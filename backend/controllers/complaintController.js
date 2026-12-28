const mongoose = require('mongoose');
const Complaint = require('../models/Complaint');
const Evidence = require('../models/Evidence');
const Notification = require('../models/Notification');
const AuditLog = require('../models/AuditLog');

const runtimeComplaints = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const getIO = () => global.io || null;

function classifyPriority(text, type) {
  const lower = (text + ' ' + type).toLowerCase();
  if (lower.includes('attack') || lower.includes('weapon') || lower.includes('knife') || lower.includes('kill') || lower.includes('assault') || lower.includes('bleeding') || lower.includes('physical abuse')) {
    return 'CRITICAL';
  } else if (lower.includes('threat') || lower.includes('stalk') || lower.includes('follow') || lower.includes('blackmail') || lower.includes('extortion') || lower.includes('domestic violence')) {
    return 'HIGH';
  } else if (lower.includes('workplace') || lower.includes('cyber') || lower.includes('message') || lower.includes('harass')) {
    return 'MEDIUM';
  }
  return 'LOW';
}

const createComplaint = async (req, res, next) => {
  try {
    const { type, incidentDate, incidentTime, location, description, witnessInfo } = req.body;

    if (!type || !incidentDate || !description) {
      return res.status(400).json({ 
        success: false, 
        error: 'Complaint submission failed: Type, Incident Date, and Description are required fields.' 
      });
    }

    const complaintId = 'RAK-' + new Date().getFullYear() + '-' + String(Math.floor(10000 + Math.random() * 90000));
    const autoPriority = classifyPriority(description, type);

    const complaintData = {
      complaintId,
      userId: req.user.userId,
      userName: req.user.name || 'Anonymous User',
      type,
      incidentDate,
      incidentTime: incidentTime || 'Unspecified',
      location: location || 'Location Unspecified',
      description,
      witnessInfo: witnessInfo || '',
      status: 'SUBMITTED',
      priority: autoPriority,
      adminResponse: 'Complaint received by Police Command Center. Awaiting initial officer review.',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    let savedComplaint = complaintData;

    if (isDbConnected()) {
      savedComplaint = await Complaint.create(complaintData);

      // Handle attached file evidence if file present in request (Multer)
      if (req.file) {
        const evidenceId = 'EVID-' + Date.now();
        await Evidence.create({
          evidenceId,
          complaintId,
          userId: req.user.userId,
          fileName: req.file.originalname,
          fileType: req.file.mimetype,
          filePath: `/uploads/${req.file.filename}`,
          fileSize: `${Math.round(req.file.size / 1024)} KB`,
          evidenceDescription: req.body.evidenceDescription || 'Uploaded during complaint creation'
        });
      }

      // User notification
      await Notification.create({
        notificationId: 'notif_' + Date.now(),
        userId: req.user.userId,
        title: '📋 Complaint Submitted',
        message: `Your complaint (${complaintId}) has been successfully submitted and logged with Police Command.`,
        type: 'COMPLAINT_STATUS'
      });
    } else {
      runtimeComplaints.unshift(savedComplaint);
    }

    // Emit Socket.IO event for Admin real-time updates
    const io = getIO();
    if (io) {
      io.emit('newComplaint', savedComplaint);
    }

    return res.status(201).json({
      success: true,
      message: 'Complaint submitted and sent to Police Admin Command Center successfully!',
      complaint: savedComplaint
    });
  } catch (err) {
    next(err);
  }
};

const getComplaints = async (req, res, next) => {
  try {
    let complaints = [];
    if (isDbConnected()) {
      if (req.user.role === 'admin') {
        complaints = await Complaint.find().sort({ createdAt: -1 });
      } else {
        complaints = await Complaint.find({ userId: req.user.userId }).sort({ createdAt: -1 });
      }
    } else {
      if (req.user.role === 'admin') {
        complaints = runtimeComplaints;
      } else {
        complaints = runtimeComplaints.filter(c => c.userId === req.user.userId);
      }
    }

    return res.json({ success: true, count: complaints.length, complaints });
  } catch (err) {
    next(err);
  }
};

const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let complaint = null;
    let evidenceList = [];

    if (isDbConnected()) {
      complaint = await Complaint.findOne({ complaintId: id });
      if (complaint) {
        evidenceList = await Evidence.find({ complaintId: id });
      }
    } else {
      complaint = runtimeComplaints.find(c => c.complaintId === id);
    }

    if (!complaint) {
      return res.status(404).json({ success: false, error: `Complaint ID '${id}' not found.` });
    }

    if (req.user.role !== 'admin' && complaint.userId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Access Denied: You are not authorized to view this complaint.' });
    }

    const complaintObj = complaint.toObject ? complaint.toObject() : { ...complaint };
    complaintObj.evidence = evidenceList;

    return res.json({ success: true, complaint: complaintObj });
  } catch (err) {
    next(err);
  }
};

const updateComplaintStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, adminResponse } = req.body;

    const validStatuses = ['SUBMITTED', 'UNDER REVIEW', 'ACTION INITIATED', 'NEEDS INFORMATION', 'RESOLVED', 'CLOSED'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: `Invalid status '${status}'. Allowed: ${validStatuses.join(', ')}` });
    }

    let complaint = null;
    if (isDbConnected()) {
      const updateData = { updatedAt: new Date() };
      if (status) updateData.status = status;
      if (adminResponse !== undefined) updateData.adminResponse = adminResponse;

      complaint = await Complaint.findOneAndUpdate(
        { complaintId: id },
        { $set: updateData },
        { new: true }
      );

      if (complaint) {
        // Audit log
        await AuditLog.create({
          logId: 'log_' + Date.now(),
          adminId: req.user.userId,
          adminName: req.user.name || 'Admin',
          action: 'COMPLAINT_STATUS_UPDATED',
          targetId: id,
          targetType: 'COMPLAINT',
          newStatus: status || complaint.status,
          details: adminResponse || `Status updated to ${status}`
        });

        // User Notification
        await Notification.create({
          notificationId: 'notif_' + Date.now(),
          userId: complaint.userId,
          title: `Complaint Status Updated: ${status || complaint.status}`,
          message: adminResponse ? `Admin Response: "${adminResponse}"` : `Your complaint ${id} status is now ${status}`,
          type: 'COMPLAINT_STATUS'
        });
      }
    } else {
      complaint = runtimeComplaints.find(c => c.complaintId === id);
      if (complaint) {
        if (status) complaint.status = status;
        if (adminResponse !== undefined) complaint.adminResponse = adminResponse;
        complaint.updatedAt = new Date();
      }
    }

    if (!complaint) {
      return res.status(404).json({ success: false, error: `Complaint ID '${id}' not found.` });
    }

    const io = getIO();
    if (io) {
      io.emit('complaintStatusUpdate', { complaintId: id, status: complaint.status, adminResponse: complaint.adminResponse, complaint });
    }

    return res.json({
      success: true,
      message: `Complaint ${complaint.complaintId} status updated to '${complaint.status}'`,
      complaint
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  runtimeComplaints
};
