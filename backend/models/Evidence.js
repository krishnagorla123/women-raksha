const mongoose = require('mongoose');

const evidenceSchema = new mongoose.Schema({
  evidenceId: { type: String, required: true, unique: true },
  complaintId: { type: String, required: true },
  userId: { type: String, required: true },
  fileName: { type: String, required: true },
  fileType: { type: String, required: true },
  category: { type: String, enum: ['photo', 'screenshot', 'audio', 'document', 'video'], default: 'photo' },
  filePath: { type: String, required: true },
  fileSize: { type: String, default: '0 KB' },
  evidenceDescription: { type: String, required: true },
  hashSignature: { type: String, default: '' },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Evidence', evidenceSchema);
