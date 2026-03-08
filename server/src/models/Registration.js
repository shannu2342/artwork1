const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    childName: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 3, max: 30 },
    guardianName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, default: '', trim: true },
    preferredProgram: { type: String, required: true, trim: true },
    notes: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'enrolled', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Registration', registrationSchema);
