const mongoose = require('mongoose');

const callActivitySchema = new mongoose.Schema({
  callId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  userName: { type: String, default: 'Anonymous User' },
  userPhone: { type: String, default: 'N/A' },
  emergencyNumber: { type: String, required: true },
  initiatedAt: { type: Date, default: Date.now },
  status: { type: String, default: 'UNKNOWN – Phone system status unavailable' },
  source: { type: String, default: 'raksha' }
});

module.exports = mongoose.model('CallActivity', callActivitySchema);
