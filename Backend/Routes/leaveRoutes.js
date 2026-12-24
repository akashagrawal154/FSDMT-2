
const express = require('express');
const router = express.Router();

const {
    applyLeave,
    getMyLeaves,
    getAllLeaves,
    reviewLeave
} = require('../Controller/leaveController');

const {
    protect,
    authorize
} = require('../Middleware/authMiddleware');

router.post('/apply', protect, applyLeave);

router.get('/my', protect, getMyLeaves);

router.get(
    '/all',
    protect,
    authorize('Admin', 'HR', 'Manager'),
    getAllLeaves
);

router.put(
    '/review/:id',
    protect,
    authorize('Admin', 'HR', 'Manager'),
    reviewLeave
);

module.exports = router;