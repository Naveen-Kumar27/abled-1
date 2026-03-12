const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  disabilityType: { 
    type: String, 
    enum: ['Blind', 'Deaf & Dumb', 'Physical Disability', 'General'], 
    required: true 
  },
  description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
