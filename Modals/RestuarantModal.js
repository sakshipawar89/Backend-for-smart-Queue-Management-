// models/Restaurant.js
const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  restaurantName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  openingHours: String,
  closingHours: String,
  closedDays: String,
  estimatedWaitTime: Number,
  maxQueueCapacity: Number,
  serviceType: { type: String, enum: ['dine-in', 'takeaway', 'both'], default: 'both' },
  logoUrl: String, // for file upload (optional)
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', RestaurantSchema);
