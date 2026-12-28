const express = require('express');
const router = express.Router();
const { 
  register, 
  sendOtp,
  verifyOtp,
  sendPhoneOtp,
  verifyPhoneOtp,
  loginPhoneOtp,
  sendAadhaarOtp, 
  verifyAadhaarOtp, 
  loginUser, 
  loginFace, 
  loginAdmin, 
  getProfile, 
  updateProfile 
} = require('../controllers/authController');
const { authenticateUser } = require('../middleware/auth');

router.post('/register', register);
// Official SMS OTP Endpoints
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
// Compatibility aliases
router.post('/send-phone-otp', sendOtp);
router.post('/verify-phone-otp', verifyOtp);
router.post('/login-phone-otp', verifyOtp);
router.post('/send-aadhaar-otp', sendAadhaarOtp);
router.post('/verify-aadhaar-otp', verifyAadhaarOtp);
router.post('/login', loginUser);
router.post('/login-face', loginFace);
router.post('/admin-login', loginAdmin);
router.get('/profile', authenticateUser, getProfile);
router.put('/profile', authenticateUser, updateProfile);

module.exports = router;



