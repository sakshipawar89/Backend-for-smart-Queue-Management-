// controllers/officeController.js
const Office = require('../Modals/OfficeModal');

exports.createOffice = async (req, res) => {
  try {
    const office = new Office(req.body);
    await office.save();
    res.status(201).json({ success: true, data: office });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
