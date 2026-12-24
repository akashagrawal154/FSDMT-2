
const Leave = require('../models/Leave');

const applyLeave = async (req, res) => {
    try {
        const employeeId = req.user.employee;

        if (!employeeId) {
            return res.status(400).json({
                message: 'No employee profile linked to this account'
            });
        }

        const { leaveType, startDate, endDate, reason } = req.body;

        if (!leaveType || !startDate || !endDate || !reason) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            start > end
        ) {
            return res.status(400).json({
                message: 'Please provide valid leave dates'
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        start.setHours(0, 0, 0, 0);
        end.setHours(0, 0, 0, 0);

        if (start < today) {
            return res.status(400).json({
                message: 'Leave cannot start in the past'
            });
        }

        const existingLeave = await Leave.findOne({
            employee: employeeId,
            status: { $in: ['Pending', 'Approved'] },
            startDate: { $lte: end },
            endDate: { $gte: start }
        });

        if (existingLeave) {
            return res.status(400).json({
                message: 'You already have a leave request for these dates'
            });
        }

        const leave = await Leave.create({
            employee: employeeId,
            leaveType,
            startDate: start,
            endDate: end,
            reason
        });

        res.status(201).json({
            message: 'Leave application submitted successfully',
            leave
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMyLeaves = async (req, res) => {
    try {
        const employeeId = req.user.employee;

        if (!employeeId) {
            return res.status(400).json({
                message: 'No employee profile linked to this account'
            });
        }

        const leaves = await Leave.find({
            employee: employeeId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: leaves.length,
            leaves
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find()
            .populate('employee', 'firstName lastName employeeId')
            .populate('reviewedBy', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: leaves.length,
            leaves
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const reviewLeave = async (req, res) => {
    try {
        const { status, reviewComment } = req.body;

        if (!['Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({
                message: 'Status must be Approved or Rejected'
            });
        }

        const leave = await Leave.findById(req.params.id);

        if (!leave) {
            return res.status(404).json({
                message: 'Leave request not found'
            });
        }

        if (leave.status !== 'Pending') {
            return res.status(400).json({
                message: 'This leave request has already been reviewed'
            });
        }

        if (status === 'Approved') {
            const overlappingLeave = await Leave.findOne({
                _id: { $ne: leave._id },
                employee: leave.employee,
                status: 'Approved',
                startDate: { $lte: leave.endDate },
                endDate: { $gte: leave.startDate }
            });

            if (overlappingLeave) {
                return res.status(400).json({
                    message: 'Another approved leave overlaps these dates'
                });
            }
        }

        leave.status = status;
        leave.reviewedBy = req.user._id;
        leave.reviewComment = reviewComment || '';

        await leave.save();

        res.status(200).json({
            message: `Leave ${status.toLowerCase()} successfully`,
            leave
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    applyLeave,
    getMyLeaves,
    getAllLeaves,
    reviewLeave
};
