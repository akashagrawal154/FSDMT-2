
const express = require('express');
const router = express.Router();

const {
    register,
    login,
    getMe,
    forgotPassword,
    resetPassword
} = require('../Controller/authController');

const {
    protect,
    authorize
} = require('../Middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);

router.get('/me', protect, getMe);

router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);

router.get(
    '/admin-only',
    protect,
    authorize('Admin'),
    (req, res) => {
        res.status(200).json({
            message: 'Admin access granted successfully'
        });
    }
);

module.exports = router;
