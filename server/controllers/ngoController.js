const NGO = require('../models/NGO');
const jwt = require('jsonwebtoken');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

// @desc    Register an NGO
// @route   POST /api/ngos/register
// @access  Public
exports.registerNGO = async (req, res) => {
  try {
    const { name, registrationNumber, yearEstablished, address, city, state,
            contact, email, password, description, acceptedTypes } = req.body;

    const existing = await NGO.findOne({ $or: [{ email }, { registrationNumber }] });
    if (existing) {
      return res.status(400).json({ success: false, message: 'NGO with this email or registration number already exists' });
    }

    const ngo = await NGO.create({
      name, registrationNumber, yearEstablished, address, city, state,
      contact, email, password, description, acceptedTypes,
    });

    res.status(201).json({
      success: true,
      message: 'Registration submitted! Admin will review within 2–3 business days.',
      ngo: { id: ngo._id, name: ngo.name, status: ngo.status },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all approved NGOs (public)
// @route   GET /api/ngos
// @access  Public
exports.getApprovedNGOs = async (req, res) => {
  try {
    const { search, city, type } = req.query;
    const query = { status: 'approved' };

    if (city) {
      query.city = { $regex: new RegExp(`^${city}$`, 'i') };
    }
    
    if (type) {
      query.acceptedTypes = { $in: [type] };
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { state: { $regex: search, $options: 'i' } }
      ];
    }

    const ngos = await NGO.find(query).select('-password');
    res.json({ success: true, count: ngos.length, data: ngos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single NGO by ID
// @route   GET /api/ngos/:id
// @access  Public
exports.getNGOById = async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id).select('-password');
    if (!ngo) return res.status(404).json({ success: false, message: 'NGO not found' });
    res.json({ success: true, data: ngo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all NGOs (admin only)
// @route   GET /api/ngos/admin/all
// @access  Private/Admin
exports.getAllNGOs = async (req, res) => {
  try {
    const ngos = await NGO.find().select('-password');
    res.json({ success: true, count: ngos.length, data: ngos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve or reject an NGO
// @route   PUT /api/ngos/:id/status
// @access  Private/Admin
exports.updateNGOStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const ngo = await NGO.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true }).select('-password');
    if (!ngo) return res.status(404).json({ success: false, message: 'NGO not found' });

    res.json({ success: true, message: `NGO ${status} successfully`, data: ngo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update NGO profile (by NGO itself)
// @route   PUT /api/ngos/profile
// @access  Private/NGO
exports.updateNGOProfile = async (req, res) => {
  try {
    const { description, acceptedTypes, contact } = req.body;
    const ngo = await NGO.findByIdAndUpdate(
      req.user._id,
      { description, acceptedTypes, contact },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, data: ngo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
