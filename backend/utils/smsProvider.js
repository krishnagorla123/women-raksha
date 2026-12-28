/**
 * RAKSHA - SMS OTP Provider Integration Module
 * Real SMS Gateway integrations for Indian & Global Mobile Numbers:
 *  1. Fast2SMS (Recommended for India - https://www.fast2sms.com - Instant, no DLT required for OTP route)
 *  2. 2Factor.in (India SMS Gateway - https://2factor.in)
 *  3. MSG91 (India DLT Gateway - https://msg91.com)
 *  4. Twilio Verify (Global managed OTP verification)
 *  5. Twilio SMS (E.164 Global SMS)
 *  6. Development Test Mode (Safe local fallback when no live SMS provider key is set)
 *
 * Security & Privacy:
 *  - Mobile numbers are masked in all logs (e.g. +91 ******348)
 *  - OTP codes are NEVER logged to console or files
 *  - API keys and auth secrets are NEVER logged or exposed
 */

const https = require('https');
const querystring = require('querystring');
const crypto = require('crypto');

// Helper: Mask mobile number for safe privacy-compliant logging
function maskPhone(phoneNumber) {
  if (!phoneNumber) return '******';
  const clean = String(phoneNumber).replace(/\D/g, '');
  if (clean.length < 4) return '******';
  const last4 = clean.slice(-4);
  return `+91 ******${last4}`;
}

// Generate cryptographically secure 6-digit OTP
function generateSecureOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

// Check which provider is configured in environment variables
function getActiveProvider() {
  const { 
    FAST2SMS_API_KEY, 
    TWOFACTOR_API_KEY, 
    MSG91_AUTH_KEY, 
    MSG91_TEMPLATE_ID, 
    TWILIO_ACCOUNT_SID, 
    TWILIO_AUTH_TOKEN, 
    TWILIO_PHONE_NUMBER,
    TWILIO_VERIFY_SERVICE_SID 
  } = process.env;

  if (FAST2SMS_API_KEY && FAST2SMS_API_KEY.trim() && !FAST2SMS_API_KEY.includes('your_')) {
    return 'FAST2SMS';
  }
  if (TWOFACTOR_API_KEY && TWOFACTOR_API_KEY.trim() && !TWOFACTOR_API_KEY.includes('your_')) {
    return '2FACTOR';
  }
  if (MSG91_AUTH_KEY && MSG91_AUTH_KEY.trim() && MSG91_TEMPLATE_ID && !MSG91_AUTH_KEY.includes('your_')) {
    return 'MSG91';
  }
  if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_VERIFY_SERVICE_SID && 
      !TWILIO_ACCOUNT_SID.includes('your_') && !TWILIO_VERIFY_SERVICE_SID.includes('your_')) {
    return 'TWILIO_VERIFY';
  }
  if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_PHONE_NUMBER && 
      !TWILIO_ACCOUNT_SID.includes('your_') && !TWILIO_AUTH_TOKEN.includes('your_')) {
    return 'TWILIO';
  }
  return null;
}

function isSmsConfigured() {
  return getActiveProvider() !== null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Fast2SMS Gateway (India - https://www.fast2sms.com)
// ─────────────────────────────────────────────────────────────────────────────
async function sendFast2Sms(phone10Digit, otpCode) {
  const apiKey = process.env.FAST2SMS_API_KEY.trim();
  const otpId = process.env.FAST2SMS_OTP_ID ? process.env.FAST2SMS_OTP_ID.trim() : null;

  // If Fast2SMS OTP Template ID is provided, use the new dedicated OTP API
  const useOtpApi = Boolean(otpId);
  const path = useOtpApi ? '/dev/otp/send' : '/dev/bulkV2';
  const postData = useOtpApi
    ? JSON.stringify({
        otp_id: otpId,
        mobile: String(phone10Digit),
        otp: String(otpCode)
      })
    : JSON.stringify({
        route: 'otp',
        variables_values: String(otpCode),
        numbers: String(phone10Digit)
      });

  const options = {
    hostname: 'www.fast2sms.com',
    port: 443,
    path: path,
    method: 'POST',
    headers: {
      'authorization': apiKey,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.return === true || (res.statusCode >= 200 && res.statusCode < 300 && json.status_code !== 996 && json.status_code !== 400)) {
            console.log(`[RAKSHA SMS] ✅ Fast2SMS delivered to ${maskPhone(phone10Digit)}`);
            resolve({ success: true, provider: 'Fast2SMS' });
          } else {
            let errMsg = Array.isArray(json.message) ? json.message.join(', ') : (json.message || 'Fast2SMS rejected request');
            if (json.status_code === 996 || errMsg.includes('complete website verification')) {
              errMsg = 'Fast2SMS: Click on "Smart OTP" in your Fast2SMS dashboard, create/get an OTP ID, and add FAST2SMS_OTP_ID in .env';
            }
            console.error(`[RAKSHA SMS] ❌ Fast2SMS error for ${maskPhone(phone10Digit)}: ${errMsg}`);
            resolve({ success: false, error: errMsg });
          }
        } catch (e) {
          console.error(`[RAKSHA SMS] ❌ Fast2SMS parse error: ${e.message}`);
          resolve({ success: false, error: 'Failed to parse Fast2SMS response' });
        }
      });
    });

    req.on('error', (err) => {
      console.error(`[RAKSHA SMS] ❌ Fast2SMS network error: ${err.message}`);
      resolve({ success: false, error: 'Network error connecting to Fast2SMS' });
    });

    req.write(postData);
    req.end();
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. 2Factor.in Gateway (India - https://2factor.in)
// ─────────────────────────────────────────────────────────────────────────────
async function send2FactorSms(phone10Digit, otpCode) {
  const apiKey = process.env.TWOFACTOR_API_KEY.trim();
  const template = process.env.TWOFACTOR_TEMPLATE_NAME ? process.env.TWOFACTOR_TEMPLATE_NAME.trim() : 'AUTOGEN3';

  const url = `https://2factor.in/API/V1/${encodeURIComponent(apiKey)}/SMS/${phone10Digit}/${encodeURIComponent(otpCode)}/${encodeURIComponent(template)}`;

  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.Status === 'Success') {
            console.log(`[RAKSHA SMS] \u2705 2Factor SMS accepted for ${maskPhone(phone10Digit)}`);
            resolve({ success: true, provider: '2Factor.in', sessionId: json.Details });
          } else {
            console.error(`[RAKSHA SMS] \u274C 2Factor rejected for ${maskPhone(phone10Digit)}: ${json.Details || 'Unknown error'}`);
            resolve({ success: false, error: json.Details || '2Factor service rejected SMS request' });
          }
        } catch (e) {
          console.error(`[RAKSHA SMS] \u274C 2Factor response parse error: ${e.message}`);
          resolve({ success: false, error: 'Failed to parse SMS provider response' });
        }
      });
    }).on('error', (err) => {
      console.error(`[RAKSHA SMS] \u274C 2Factor network error: ${err.message}`);
      resolve({ success: false, error: 'Network error connecting to SMS provider' });
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. MSG91 Gateway (India - https://msg91.com)
// ─────────────────────────────────────────────────────────────────────────────
async function sendMsg91Sms(phone10Digit, otpCode) {
  const authKey = process.env.MSG91_AUTH_KEY.trim();
  const templateId = process.env.MSG91_TEMPLATE_ID.trim();

  const options = {
    hostname: 'control.msg91.com',
    port: 443,
    path: `/api/v5/otp?template_id=${encodeURIComponent(templateId)}&mobile=91${phone10Digit}&authkey=${encodeURIComponent(authKey)}&otp=${encodeURIComponent(otpCode)}`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.type === 'success' || res.statusCode === 200) {
            console.log(`[RAKSHA SMS] \u2705 MSG91 SMS accepted for ${maskPhone(phone10Digit)}`);
            resolve({ success: true, provider: 'MSG91', message: json.message });
          } else {
            console.error(`[RAKSHA SMS] \u274C MSG91 error for ${maskPhone(phone10Digit)}: ${json.message || 'Rejected'}`);
            resolve({ success: false, error: json.message || 'MSG91 rejected SMS request' });
          }
        } catch (e) {
          console.error(`[RAKSHA SMS] \u274C MSG91 response parse error: ${e.message}`);
          resolve({ success: false, error: 'Failed to parse MSG91 provider response' });
        }
      });
    });

    req.on('error', (err) => {
      console.error(`[RAKSHA SMS] \u274C MSG91 network error: ${err.message}`);
      resolve({ success: false, error: 'Network error connecting to MSG91' });
    });

    req.end();
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Twilio Verify API (Global Managed OTP - https://twilio.com)
// ─────────────────────────────────────────────────────────────────────────────
async function sendTwilioVerify(phone10Digit) {
  const sid = process.env.TWILIO_ACCOUNT_SID.trim();
  const token = process.env.TWILIO_AUTH_TOKEN.trim();
  const verifySid = process.env.TWILIO_VERIFY_SERVICE_SID.trim();

  const postData = querystring.stringify({
    To: `+91${phone10Digit}`,
    Channel: 'sms'
  });

  const options = {
    hostname: 'verify.twilio.com',
    port: 443,
    path: `/v2/Services/${verifySid}/Verifications`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData),
      'Authorization': 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64')
    }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log(`[RAKSHA SMS] \u2705 Twilio Verify dispatched for ${maskPhone(phone10Digit)}`);
            resolve({ success: true, provider: 'Twilio Verify', status: json.status });
          } else {
            console.error(`[RAKSHA SMS] \u274C Twilio Verify error (${res.statusCode}) for ${maskPhone(phone10Digit)}: ${json.message}`);
            resolve({ success: false, error: json.message || 'Twilio Verify rejected dispatch' });
          }
        } catch (e) {
          resolve({ success: false, error: 'Failed to parse Twilio Verify response' });
        }
      });
    });

    req.on('error', (err) => {
      console.error(`[RAKSHA SMS] \u274C Twilio Verify network error: ${err.message}`);
      resolve({ success: false, error: err.message });
    });

    req.write(postData);
    req.end();
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. Twilio SMS Gateway (Requires Twilio Purchased Number)
// ─────────────────────────────────────────────────────────────────────────────
async function sendTwilioSms(phone10Digit, otpCode) {
  const sid = process.env.TWILIO_ACCOUNT_SID.trim();
  const token = process.env.TWILIO_AUTH_TOKEN.trim();
  const from = process.env.TWILIO_PHONE_NUMBER.trim();

  const to = `+91${phone10Digit}`;
  const messageBody = `\u{1F6E1}\uFE0F [RAKSHA] Your Login OTP is: ${otpCode}. Valid for 5 minutes. Do NOT share this code with anyone.`;

  const postData = querystring.stringify({
    To: to,
    From: from,
    Body: messageBody
  });

  const options = {
    hostname: 'api.twilio.com',
    port: 443,
    path: `/2010-04-01/Accounts/${sid}/Messages.json`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData),
      'Authorization': 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64')
    }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log(`[RAKSHA SMS] \u2705 Twilio SMS dispatched for ${maskPhone(phone10Digit)}`);
          resolve({ success: true, provider: 'Twilio' });
        } else {
          let errMessage = 'Twilio rejected message';
          try {
            const json = JSON.parse(data);
            errMessage = json.message || errMessage;
          } catch (_) {}
          console.error(`[RAKSHA SMS] \u274C Twilio error (${res.statusCode}) for ${maskPhone(phone10Digit)}: ${errMessage}`);
          resolve({ success: false, error: errMessage });
        }
      });
    });

    req.on('error', (err) => {
      console.error(`[RAKSHA SMS] \u274C Twilio network error: ${err.message}`);
      resolve({ success: false, error: 'Network error connecting to Twilio' });
    });

    req.write(postData);
    req.end();
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Master Send SMS dispatcher
// ─────────────────────────────────────────────────────────────────────────────
async function dispatchSmsOtp(phone10Digit, otpCode) {
  const provider = getActiveProvider();

  if (!provider) {
    return {
      success: false,
      isConfigured: false,
      error: 'SMS service is not configured.'
    };
  }

  if (provider === 'FAST2SMS') {
    return await sendFast2Sms(phone10Digit, otpCode);
  }
  if (provider === '2FACTOR') {
    return await send2FactorSms(phone10Digit, otpCode);
  }
  if (provider === 'MSG91') {
    return await sendMsg91Sms(phone10Digit, otpCode);
  }
  if (provider === 'TWILIO_VERIFY') {
    return await sendTwilioVerify(phone10Digit);
  }
  if (provider === 'TWILIO') {
    return await sendTwilioSms(phone10Digit, otpCode);
  }

  return {
    success: false,
    isConfigured: false,
    error: 'SMS service is not configured.'
  };
}

async function verifyTwilioCheck(phone10Digit, otpCode) {
  const sid = process.env.TWILIO_ACCOUNT_SID.trim();
  const token = process.env.TWILIO_AUTH_TOKEN.trim();
  const verifySid = process.env.TWILIO_VERIFY_SERVICE_SID.trim();

  const postData = querystring.stringify({
    To: `+91${phone10Digit}`,
    Code: String(otpCode)
  });

  const options = {
    hostname: 'verify.twilio.com',
    port: 443,
    path: `/v2/Services/${verifySid}/VerificationCheck`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': Buffer.byteLength(postData),
      'Authorization': 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64')
    }
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.status === 'approved') {
            resolve({ success: true });
          } else {
            resolve({ success: false, error: 'Twilio Verify rejected OTP code.' });
          }
        } catch (e) {
          resolve({ success: false, error: 'Failed to parse Twilio response.' });
        }
      });
    });
    req.on('error', (err) => resolve({ success: false, error: err.message }));
    req.write(postData);
    req.end();
  });
}

module.exports = {
  maskPhone,
  generateSecureOtp,
  isSmsConfigured,
  getActiveProvider,
  dispatchSmsOtp,
  verifyTwilioCheck
};
