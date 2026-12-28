const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  phone: { type: String, default: '' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  emergencyContact: {
    name: { type: String, default: 'Family Member' },
    phone: { type: String, default: '112' }
  },
  preferredLanguage: { type: String, default: 'English' },
  // Aadhaar Identity Verification (Privacy Compliant - No raw numbers stored)
  aadhaarLast4: { type: String, default: '' },
  aadhaarHash: { type: String, default: '' },
  isIdentityVerified: { type: Boolean, default: false },
  identityVerifiedAt: { type: Date },
  verificationMethod: { type: String, enum: ['aadhaar_mock', 'govt_id', 'none'], default: 'none' },
  // Face Recognition Biometrics (128-dim normalized embedding array)
  faceDescriptor: { type: [Number], default: [] },
  faceEnrolled: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);

