const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  logId: { type: String, required: true, unique: true },
  adminId: { type: String, required: true },
  adminName: { type: String, default: 'System Admin' },
  action: { type: String, required: true },
  targetId: { type: String, default: '' },
  targetType: { type: String, enum: ['COMPLAINT', 'EMERGENCY', 'EVIDENCE', 'USER', 'SYSTEM'], default: 'COMPLAINT' },
  oldStatus: { type: String, default: '' },
  newStatus: { type: String, default: '' },
  details: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
