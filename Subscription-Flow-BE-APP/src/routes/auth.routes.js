const express = require('express');
const { authenticateUser } = require('../middleware/auth');
const { validateFirebaseToken, getUserProfile, updateUserRole } = require('../controllers/auth.controller');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

// Test route to check if auth routes are working
router.get('/test', (req, res) => {
  res.json({ message: 'Auth routes are working' });
});

// Validate Firebase token and get user info
router.post('/verify-token', asyncHandler(validateFirebaseToken));

// Get user profile with roles
router.get('/profile', authenticateUser, asyncHandler(getUserProfile));

// Update user role (finance admin only)
router.put('/role/:userId', authenticateUser, asyncHandler(updateUserRole));

module.exports = router;