const mongoose = require('mongoose');
const CallActivity = require('../models/CallActivity');
const User = require('../models/User');

const runtimeCalls = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

exports.initiateCall = async (req, res, next) => {
  try {
    const { emergencyNumber } = req.body;
    const numberToCall = emergencyNumber || process.env.EMERGENCY_HELPLINE_NUMBER || '112';

    let userName = req.user ? req.user.name : 'User';
    let userPhone = req.user ? (req.user.phone || 'N/A') : 'N/A';

    if (req.user && isDbConnected()) {
      const user = await User.findOne({ userId: req.user.userId });
      if (user) {
        userName = user.name;
        userPhone = user.phone || 'N/A';
      }
    }

    const callId = `CALL-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const callRecord = {
      callId,
      userId: req.user ? req.user.userId : 'guest',
      userName,
      userPhone,
      emergencyNumber: numberToCall,
      initiatedAt: new Date(),
      status: 'RINGING – Waiting for Admin to Lift',
      source: 'raksha'
    };

    if (isDbConnected()) {
      await CallActivity.create(callRecord);
    } else {
      runtimeCalls.unshift(callRecord);
    }

    // Real-time broadcast to Admin login command center
    if (global.io) {
      global.io.emit('incomingUserCall', callRecord);
    }

    res.status(201).json({
      success: true,
      message: 'User emergency call initiated. Waiting for Police Admin to lift call.',
      data: callRecord
    });
  } catch (err) {
    next(err);
  }
};

exports.liftCall = async (req, res, next) => {
  try {
    const { callId } = req.params;
    let updatedCall = null;

    if (isDbConnected()) {
      updatedCall = await CallActivity.findOneAndUpdate(
        { callId },
        { status: 'CONNECTED – Lifted by Admin' },
        { new: true }
      );
    } else {
      updatedCall = runtimeCalls.find(c => c.callId === callId);
      if (updatedCall) {
        updatedCall.status = 'CONNECTED – Lifted by Admin';
      }
    }

    if (!updatedCall) {
      return res.status(404).json({ success: false, error: 'Call record not found.' });
    }

    // Broadcast Socket.IO event to all connected users & admins
    if (global.io) {
      global.io.emit('callLifted', { callId, status: 'CONNECTED – Lifted by Admin', call: updatedCall });
    }

    res.json({
      success: true,
      message: 'Police Admin successfully lifted the user call.',
      data: updatedCall
    });
  } catch (err) {
    next(err);
  }
};

exports.getMyCalls = async (req, res, next) => {
  try {
    let calls = [];
    if (isDbConnected()) {
      calls = await CallActivity.find({ userId: req.user.userId }).sort({ initiatedAt: -1 });
    } else {
      calls = runtimeCalls.filter(c => c.userId === req.user.userId);
    }
    res.json({ success: true, count: calls.length, data: calls });
  } catch (err) {
    next(err);
  }
};

exports.getAdminCalls = async (req, res, next) => {
  try {
    let calls = [];
    if (isDbConnected()) {
      calls = await CallActivity.find().sort({ initiatedAt: -1 });
    } else {
      calls = runtimeCalls;
    }
    res.json({ success: true, count: calls.length, data: calls });
  } catch (err) {
    next(err);
  }
};
