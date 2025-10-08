// controllers/restaurantController.js
const Restaurant = require('../Modals/RestuarantModal');

exports.createRestaurant = async (req, res) => {
  try {
    const data = req.body;
    
    // If file upload (logo) exists, save URL/path
    if (req.file) {
      data.logoUrl = req.file.path; // depends on multer config
    }

    const restaurant = new Restaurant(data);
    await restaurant.save();
    res.status(201).json({ success: true, data: restaurant });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
