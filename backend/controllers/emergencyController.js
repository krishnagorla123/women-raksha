const mongoose = require('mongoose');
const EmergencyAlert = require('../models/EmergencyAlert');
const Notification = require('../models/Notification');
const AuditLog = require('../models/AuditLog');

const runtimeAlerts = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getIO = () => {
  return global.io || null;
};

const createSOSAlert = async (req, res, next) => {
  try {
    const { latitude, longitude, accuracy, emergencyType, description } = req.body;
    
    if (latitude === undefined || longitude === undefined || latitude === null || longitude === null) {
      return res.status(400).json({ 
        success: false, 
        error: 'Location permission missing or coordinates unavailable. Please grant browser location permission on your phone/device.' 
      });
    }

    const alertId = 'SOS-' + new Date().getFullYear() + '-' + String(Math.floor(10000 + Math.random() * 90000));
    
    const alertData = {
      alertId,
      userId: req.user.userId,
      userName: req.user.name || 'Anonymous User',
      phone: req.user.phone || '112',
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      accuracy: parseFloat(accuracy || 10),
      emergencyType: emergencyType || 'SOS Immediate Emergency',
      description: description || 'User activated Emergency SOS alert with Live GPS Location',
      status: 'ACTIVE',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    let savedAlert = alertData;

    if (isDbConnected()) {
      savedAlert = await EmergencyAlert.create(alertData);
      // Create Notification for user
      await Notification.create({
        notificationId: 'notif_' + Date.now(),
        userId: req.user.userId,
        title: '🚨 Emergency SOS Dispatched',
        message: `Your SOS alert (ID: ${alertId}) was successfully transmitted with GPS coordinates (${latitude.toFixed(4)}, ${longitude.toFixed(4)}).`,
        type: 'EMERGENCY_ALERT'
      });
    } else {
      runtimeAlerts.unshift(savedAlert);
    }

    // Real-time broadcast to Admin Command via Socket.IO
    const io = getIO();
    if (io) {
      io.emit('newEmergency', savedAlert);
    }

    return res.status(201).json({
      success: true,
      message: 'Emergency SOS Alert & Live Location transmitted to Police Admin Command Center successfully!',
      alert: savedAlert
    });
  } catch (err) {
    next(err);
  }
};

const getEmergencies = async (req, res, next) => {
  try {
    let alerts = [];
    if (isDbConnected()) {
      if (req.user.role === 'admin') {
        alerts = await EmergencyAlert.find().sort({ createdAt: -1 });
      } else {
        alerts = await EmergencyAlert.find({ userId: req.user.userId }).sort({ createdAt: -1 });
      }
    } else {
      if (req.user.role === 'admin') {
        alerts = runtimeAlerts;
      } else {
        alerts = runtimeAlerts.filter(a => a.userId === req.user.userId);
      }
    }
    return res.json({ success: true, count: alerts.length, alerts });
  } catch (err) {
    next(err);
  }
};

const updateEmergencyStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['ACTIVE', 'ACKNOWLEDGED', 'RESPONDING', 'RESOLVED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: `Invalid status '${status}'. Must be one of: ${validStatuses.join(', ')}` });
    }

    let alert = null;
    if (isDbConnected()) {
      alert = await EmergencyAlert.findOneAndUpdate(
        { alertId: id },
        { $set: { status, updatedAt: new Date() } },
        { new: true }
      );
      if (alert) {
        // Audit log for admin action
        await AuditLog.create({
          logId: 'log_' + Date.now(),
          adminId: req.user.userId,
          adminName: req.user.name || 'Admin',
          action: 'EMERGENCY_STATUS_UPDATED',
          targetId: id,
          targetType: 'EMERGENCY',
          newStatus: status,
          details: `Emergency status updated to ${status}`
        });

        // Notify user of status update
        await Notification.create({
          notificationId: 'notif_' + Date.now(),
          userId: alert.userId,
          title: `Emergency Alert Update: ${status}`,
          message: `Your emergency alert ${alert.alertId} status has been updated to ${status} by Admin Command.`,
          type: 'EMERGENCY_ALERT'
        });
      }
    } else {
      alert = runtimeAlerts.find(a => a.alertId === id);
      if (alert) {
        alert.status = status;
        alert.updatedAt = new Date();
      }
    }

    if (!alert) {
      return res.status(404).json({ success: false, error: 'Emergency alert ID not found.' });
    }

    const io = getIO();
    if (io) {
      io.emit('emergencyStatusUpdate', { alertId: id, status, alert });
    }

    return res.json({
      success: true,
      message: `Emergency Alert ${alert.alertId} status updated to '${status}'`,
      alert
    });
  } catch (err) {
    next(err);
  }
};

const updateLiveLocation = async (req, res, next) => {
  try {
    const { alertId, latitude, longitude, accuracy } = req.body;

    if (latitude === undefined || longitude === undefined) {
      return res.status(400).json({ success: false, error: 'Latitude and Longitude are required for location updates.' });
    }

    let alert = null;
    if (isDbConnected()) {
      if (alertId) {
        alert = await EmergencyAlert.findOneAndUpdate(
          { alertId },
          { $set: { latitude: parseFloat(latitude), longitude: parseFloat(longitude), accuracy: parseFloat(accuracy || 10), updatedAt: new Date() } },
          { new: true }
        );
      }
    } else {
      if (alertId) {
        alert = runtimeAlerts.find(a => a.alertId === alertId);
        if (alert) {
          alert.latitude = parseFloat(latitude);
          alert.longitude = parseFloat(longitude);
          alert.accuracy = parseFloat(accuracy || 10);
          alert.updatedAt = new Date();
        }
      }
    }

    const io = getIO();
    if (io && alert) {
      io.emit('locationUpdate', { alertId: alert.alertId, latitude, longitude, accuracy });
    }

    return res.json({ success: true, message: 'Location updated', alert });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createSOSAlert,
  getEmergencies,
  updateEmergencyStatus,
  updateLiveLocation,
  runtimeAlerts
};
