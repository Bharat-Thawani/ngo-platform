const express = require('express');
const router = express.Router();
const {
  createDonation,
  getMyDonations,
  getIncomingDonations,
  updateDonationStatus,
  getAllDonations,
} = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/auth');

// Donor routes
router.post('/', protect, authorize('donor'), createDonation);
router.get('/my', protect, authorize('donor'), getMyDonations);

// NGO routes
router.get('/incoming', protect, authorize('ngo'), getIncomingDonations);
router.put('/:id/status', protect, authorize('ngo'), updateDonationStatus);

// Admin routes
router.get('/all', protect, authorize('admin'), getAllDonations);

module.exports = router;
