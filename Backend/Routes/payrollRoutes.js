
const express = require('express');
const router = express.Router();

const {
    generatePayroll,
    getAllPayroll,
    getMyPayslips,
    updatePaymentStatus,
    getPayrollByMonth
} = require('../Controller/payrollController');

const {
    protect,
    authorize
} = require('../Middleware/authMiddleware');

router.post(
    '/generate',
    protect,
    authorize('Admin', 'HR'),
    generatePayroll
);

router.get(
    '/all',
    protect,
    authorize('Admin', 'HR', 'Manager'),
    getAllPayroll
);

router.get(
    '/my-payslips',
    protect,
    getMyPayslips
);

router.put(
    '/payment/:id',
    protect,
    authorize('Admin', 'HR'),
    updatePaymentStatus
);

router.get(
    '/monthly',
    protect,
    authorize('Admin', 'HR', 'Manager'),
    getPayrollByMonth
);

module.exports = router;
