const mongoose = require('mongoose');

const TokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  serviceType: { type: String, enum: ['clinic', 'restaurant', 'office'], required: true },
  placeName: { type: String, required: true },
  tokenNumber: { type: Number, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
}, { timestamps: true });

// Ensure one token per user/serviceType/date
TokenSchema.index({ userId: 1, serviceType: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Token', TokenSchema);
