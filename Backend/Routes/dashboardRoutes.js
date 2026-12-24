
const express = require('express');
const router = express.Router();

const {
    getDashboardStats
} = require('../Controller/dashboardController');

const {
    protect,
    authorize
} = require('../Middleware/authMiddleware');

router.get(
    '/stats',
    protect,
    authorize('Admin', 'HR'),
    getDashboardStats
);

module.exports = router;
