
const express = require('express');
const router = express.Router();

const {
    checkIn,
    checkOut,
    getMyAttendance,
    getAllAttendance,
    getMonthlyReport
} = require('../Controller/attendanceController');

const {
    protect,
    authorize
} = require('../Middleware/authMiddleware');

router.post('/check-in', protect, checkIn);

router.post('/check-out', protect, checkOut);

router.get('/my', protect, getMyAttendance);

router.get(
    '/all',
    protect,
    authorize('Admin', 'HR', 'Manager'),
    getAllAttendance
);

router.get(
    '/monthly-report',
    protect,
    authorize('Admin', 'HR', 'Manager'),
    getMonthlyReport
);

module.exports = router;
