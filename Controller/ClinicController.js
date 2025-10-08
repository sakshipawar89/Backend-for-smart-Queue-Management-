// controllers/clinicController.js
const Clinic = require('../Modals/ClinicModal');

exports.createClinic = async (req, res) => {
  try {
    const clinic = new Clinic(req.body);
    await clinic.save();
    res.status(201).json({ success: true, data: clinic });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
