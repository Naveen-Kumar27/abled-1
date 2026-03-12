const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  disabilityType: { 
    type: String, 
    enum: ['Blind', 'Deaf & Dumb', 'Physical Disability', 'None'], 
    default: 'None' 
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
