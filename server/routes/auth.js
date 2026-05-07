const express = require('express');
const router = express.Router();
const { registerDonor, login, getMe, forgotPassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', registerDonor);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/me', protect, getMe);

module.exports = router;
