const mongoose = require('mongoose');

const legalResourceSchema = new mongoose.Schema({
  resourceId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  lawReference: { type: String, required: true },
  explanation: { type: String, required: true },
  source: { type: String, default: 'India Code / Official Government Legal Portal' },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LegalResource', legalResourceSchema);
