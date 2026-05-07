const express = require('express');
const router = express.Router();
const {
  registerNGO,
  getApprovedNGOs,
  getNGOById,
  getAllNGOs,
  updateNGOStatus,
  updateNGOProfile,
} = require('../controllers/ngoController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.post('/register', registerNGO);
router.get('/', getApprovedNGOs);
router.get('/:id', getNGOById);

// Admin routes
router.get('/admin/all', protect, authorize('admin'), getAllNGOs);
router.put('/:id/status', protect, authorize('admin'), updateNGOStatus);

// NGO own profile
router.put('/profile', protect, authorize('ngo'), updateNGOProfile);

module.exports = router;
