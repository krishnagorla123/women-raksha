const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  complaintId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  userName: { type: String, default: 'Anonymous User' },
  type: { 
    type: String, 
    enum: ['Harassment', 'Threat', 'Domestic Violence', 'Sexual Harassment', 'Stalking', 'Cyber Crime', 'Physical Abuse', 'Workplace Harassment', 'Other Safety Issue'],
    required: true 
  },
  incidentDate: { type: String, required: true },
  incidentTime: { type: String, default: '' },
  location: { type: String, default: 'Location Unspecified' },
  description: { type: String, required: true },
  witnessInfo: { type: String, default: '' },
  status: { 
    type: String, 
    enum: ['SUBMITTED', 'UNDER REVIEW', 'ACTION INITIATED', 'NEEDS INFORMATION', 'RESOLVED', 'CLOSED'],
    default: 'SUBMITTED'
  },
  priority: { 
    type: String, 
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    default: 'MEDIUM'
  },
  adminResponse: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Complaint', complaintSchema);
