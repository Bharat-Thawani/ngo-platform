const Donation = require('../models/Donation');
const NGO = require('../models/NGO');

// @desc    Create a donation request
// @route   POST /api/donations
// @access  Private/Donor
exports.createDonation = async (req, res) => {
  try {
    const { ngoId, donationType, message, donorContact } = req.body;

    const ngo = await NGO.findById(ngoId);
    if (!ngo || ngo.status !== 'approved') {
      return res.status(404).json({ success: false, message: 'NGO not found or not approved' });
    }

    const donation = await Donation.create({
      donor: req.user._id,
      donorName: `${req.user.firstName} ${req.user.lastName}`,
      donorContact,
      ngo: ngoId,
      ngoName: ngo.name,
      donationType,
      message,
    });

    res.status(201).json({ success: true, data: donation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get donations for logged-in donor
// @route   GET /api/donations/my
// @access  Private/Donor
exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get incoming donations for logged-in NGO
// @route   GET /api/donations/incoming
// @access  Private/NGO
exports.getIncomingDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ ngo: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update donation status (NGO accepts/rejects)
// @route   PUT /api/donations/:id/status
// @access  Private/NGO
exports.updateDonationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected', 'completed'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const donation = await Donation.findOne({ _id: req.params.id, ngo: req.user._id });
    if (!donation) {
      return res.status(404).json({ success: false, message: 'Donation not found or not authorized' });
    }

    donation.status = status;
    await donation.save();

    res.json({ success: true, data: donation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all donations (admin)
// @route   GET /api/donations/all
// @access  Private/Admin
exports.getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json({ success: true, count: donations.length, data: donations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
