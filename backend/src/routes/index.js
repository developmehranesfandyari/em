const express = require('express');
const authRoutes = require('./authRoutes');

const router = express.Router();

// Authentication routes
router.use('/auth', authRoutes);

// Health check
router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'سرور در حال کار است',
        timestamp: new Date().toISOString(),
        endpoints: {
            auth: {
                register: 'POST /api/auth/register',
                login: 'POST /api/auth/login',
                me: 'GET /api/auth/me',
                updateMe: 'PATCH /api/auth/me',
                changePassword: 'PATCH /api/auth/change-password',
                logout: 'POST /api/auth/logout',
                forgotPassword: 'POST /api/auth/forgot-password'
            }
        }
    });
});

module.exports = router;