// models/Office.js
const mongoose = require('mongoose');

const OfficeSchema = new mongoose.Schema({
  adminName: { type: String, required: true },
  officeName: { type: String, required: true },
  department: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  address: String,
  openingTime: String,
  closingTime: String,
  workingDays: String,
}, { timestamps: true });

module.exports = mongoose.model('Office', OfficeSchema);
