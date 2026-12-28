const mongoose = require('mongoose');
const User = require('../models/User');
const Complaint = require('../models/Complaint');
const EmergencyAlert = require('../models/EmergencyAlert');
const Evidence = require('../models/Evidence');
const AuditLog = require('../models/AuditLog');
const { runtimeUsers } = require('./authController');
const { runtimeComplaints } = require('./complaintController');
const { runtimeAlerts } = require('./emergencyController');

const isDbConnected = () => mongoose.connection.readyState === 1;

const getAdminAnalytics = async (req, res, next) => {
  try {
    let totalUsers = 0;
    let activeEmergencies = 0;
    let totalComplaints = 0;
    let pendingComplaints = 0;
    let resolvedCases = 0;
    let totalEvidence = 0;
    let emergencyAlertsCount = 0;

    const complaintsByType = {};
    const complaintsByStatus = {};

    if (isDbConnected()) {
      totalUsers = await User.countDocuments({ role: 'user' });
      activeEmergencies = await EmergencyAlert.countDocuments({ status: 'ACTIVE' });
      emergencyAlertsCount = await EmergencyAlert.countDocuments();
      totalComplaints = await Complaint.countDocuments();
      pendingComplaints = await Complaint.countDocuments({ status: { $in: ['SUBMITTED', 'UNDER REVIEW'] } });
      resolvedCases = await Complaint.countDocuments({ status: 'RESOLVED' });
      totalEvidence = await Evidence.countDocuments();

      const allComplaints = await Complaint.find();
      allComplaints.forEach(c => {
        complaintsByType[c.type] = (complaintsByType[c.type] || 0) + 1;
        complaintsByStatus[c.status] = (complaintsByStatus[c.status] || 0) + 1;
      });
    } else {
      totalUsers = runtimeUsers.filter(u => u.role === 'user').length;
      activeEmergencies = runtimeAlerts.filter(a => a.status === 'ACTIVE').length;
      emergencyAlertsCount = runtimeAlerts.length;
      totalComplaints = runtimeComplaints.length;
      pendingComplaints = runtimeComplaints.filter(c => c.status === 'SUBMITTED' || c.status === 'UNDER REVIEW').length;
      resolvedCases = runtimeComplaints.filter(c => c.status === 'RESOLVED').length;

      runtimeComplaints.forEach(c => {
        complaintsByType[c.type] = (complaintsByType[c.type] || 0) + 1;
        complaintsByStatus[c.status] = (complaintsByStatus[c.status] || 0) + 1;
      });
    }

    return res.json({
      success: true,
      analytics: {
        totalUsers,
        activeEmergencies,
        emergencyAlerts: emergencyAlertsCount,
        totalComplaints,
        pendingComplaints,
        resolvedCases,
        totalEvidence,
        complaintsByType,
        complaintsByStatus
      }
    });
  } catch (err) {
    next(err);
  }
};

const getAuditLogs = async (req, res, next) => {
  try {
    let logs = [];
    if (isDbConnected()) {
      logs = await AuditLog.find().sort({ timestamp: -1 });
    }
    return res.json({ success: true, count: logs.length, logs });
  } catch (err) {
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    let users = [];
    if (isDbConnected()) {
      users = await User.find({ role: 'user' }).select('-passwordHash -aadhaarHash -faceDescriptor').sort({ createdAt: -1 });
    } else {
      users = runtimeUsers.filter(u => u.role === 'user').map(({ passwordHash, aadhaarHash, faceDescriptor, ...clean }) => clean);
    }
    return res.json({ success: true, count: users.length, users });
  } catch (err) {
    next(err);
  }
};


module.exports = {
  getAdminAnalytics,
  getAuditLogs,
  getAllUsers
};
