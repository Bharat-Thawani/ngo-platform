const jwt = require('jsonwebtoken');
const User = require('../models/User');
const NGO = require('../models/NGO');

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc    Register donor
// @route   POST /api/auth/register
// @access  Public
exports.registerDonor = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, city, state, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const user = await User.create({ firstName, lastName, email, phone, city, state, password });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        city: user.city,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Login user / NGO / admin
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    let account = null;

    if (role === 'ngo') {
      account = await NGO.findOne({ email }).select('+password');
    } else {
      account = await User.findOne({ email }).select('+password');
    }

    if (!account) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Strict Role Check
    if (account.role !== role) {
      return res.status(401).json({ success: false, message: `Access denied. This account is not registered as a ${role}.` });
    }

    const isMatch = await account.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // For NGOs, optionally check if approved (user didn't explicitly ask but it's good practice)
    // if (role === 'ngo' && account.status !== 'approved') {
    //   return res.status(401).json({ success: false, message: 'Your NGO account is pending approval.' });
    // }

    const token = generateToken(account._id);

    res.json({
      success: true,
      token,
      user: {
        id: account._id,
        name: account.firstName
          ? `${account.firstName} ${account.lastName}`
          : account.name,
        email: account.email,
        role: account.role,
        city: account.city,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current logged-in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};
