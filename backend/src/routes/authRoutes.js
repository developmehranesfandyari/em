const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

// Public routes (بدون نیاز به توکن)
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);

// Protected routes (نیاز به توکن)
router.get('/me', authController.protect, authController.getMe);
router.patch('/me', authController.protect, authController.updateMe);
router.patch('/change-password', authController.protect, authController.changePassword);
router.post('/logout', authController.protect, authController.logout);

module.exports = router;