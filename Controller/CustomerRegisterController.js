const Customer = require('../Modals/CustomerRegisterModal');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In real apps, store in .env file and access via process.env.JWT_SECRET
const JWT_SECRET = 'your_jwt_secret_key_here';

exports.registerCustomer = async (req, res) => {
  const { customerName, email, password } = req.body;

  try {
    // Check if customer already exists
    const existingCustomer = await Customer.findOne({ email });
    if (existingCustomer) {
      return res.status(400).json({ message: 'Customer already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new customer
    const customer = new Customer({
      customerName,
      email,
      password: hashedPassword,
    });

    await customer.save();

    res.status(201).json({ message: 'Customer registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.loginCustomer = async (req, res) => {
  const { email, password } = req.body;

  try {
    const customer = await Customer.findOne({ email });
    if (!customer) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: customer._id, role: 'customer' },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      customer: {
        id: customer._id,
        customerName: customer.customerName,
        email: customer.email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
