const mongoose = require('mongoose');

const supportResourceSchema = new mongoose.Schema({
  resourceId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  phone: { type: String, required: true },
  website: { type: String, default: '' },
  availability: { type: String, default: '24/7 Available' }
});

module.exports = mongoose.model('SupportResource', supportResourceSchema);
