const mongoose = require('mongoose');

const emergencyAlertSchema = new mongoose.Schema({
  alertId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  userName: { type: String, default: 'Anonymous User' },
  phone: { type: String, default: '112' },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  accuracy: { type: Number, default: 0 },
  emergencyType: { type: String, default: 'SOS Immediate Help' },
  description: { type: String, default: 'Emergency SOS alert sent via Raksha platform' },
  status: { 
    type: String, 
    enum: ['ACTIVE', 'ACKNOWLEDGED', 'RESPONDING', 'RESOLVED', 'CANCELLED'],
    default: 'ACTIVE'
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('EmergencyAlert', emergencyAlertSchema);
