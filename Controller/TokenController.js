const Token = require('../Modals/CustomerTokenModal');
const Clinic = require('../Modals/ClinicModal');
const Restaurant = require('../Modals/RestuarantModal');
const Office = require('../Modals/OfficeModal');
const mongoose = require('mongoose');

// Get list of places based on service type
exports.getPlaces = async (req, res) => {
  const { type } = req.params;

  try {
    let places = [];

    switch (type) {
      case 'clinic':
        places = await Clinic.find({}, 'clinicName');
        break;
      case 'restaurant':
        places = await Restaurant.find({}, 'restaurantName');
        break;
      case 'office':
        places = await Office.find({}, 'officeName');
        break;
      default:
        return res.status(400).json({ error: 'Invalid service type' });
    }

    return res.json(places);
  } catch (err) {
    console.error('Error fetching places:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

// Generate service token
exports.generateToken = async (req, res) => {
  try {
    const userId = req.user.id; // Provided from auth middleware
    const { type: serviceType, placeName, date, time } = req.body;

    if (!serviceType || !placeName || !date || !time) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Normalize date to 00:00 to ensure day-only comparison
    const tokenDate = new Date(date);
    tokenDate.setHours(0, 0, 0, 0);

    // Ensure ObjectId is created with `new`
    const objectUserId = new mongoose.Types.ObjectId(userId);

    // Check if user already has a token for the same service type and day
    const existingToken = await Token.findOne({
      userId: objectUserId,
      serviceType,
      date: tokenDate
    });

    if (existingToken) {
      return res.status(400).json({
        error: `You already have a token for ${serviceType} on this date.`
      });
    }

    // Determine the next token number for the day & type
    const lastToken = await Token.find({ serviceType, date: tokenDate })
      .sort({ tokenNumber: -1 })
      .limit(1);

    const newTokenNumber = lastToken.length > 0
      ? lastToken[0].tokenNumber + 1
      : 1;

    const token = new Token({
      userId: objectUserId,
      serviceType,
      placeName,
      tokenNumber: newTokenNumber,
      date: tokenDate,
      time
    });

    await token.save();

    return res.json({ tokenNumber: newTokenNumber });
  } catch (error) {
    console.error('Generate token error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
};
