const mongoose = require('mongoose');

const workshopSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    venue: { type: String, default: '', trim: true },
    scheduleDate: { type: Date, required: true },
    seats: { type: Number, default: 25 },
    image: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workshop', workshopSchema);
