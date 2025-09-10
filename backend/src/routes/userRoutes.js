const express = require('express');
const userController = require('../controllers/userController');
const authController = require('../controllers/authController');

const router = express.Router();

// Protected routes - نیاز به token
router.get('/me', authController.protect, userController.getMe);
router.patch('/me', authController.protect, userController.updateMe);

module.exports = router;