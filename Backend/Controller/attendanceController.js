
const Attendance = require('../models/Attendance');
const Employee = require('../models/Employee');

const checkIn = async (req, res) => {
    try {
        const employeeId = req.user.employee;

        if (!employeeId) {
            return res.status(400).json({
                message: 'No employee profile linked to this account'
            });
        }

        const now = new Date();

        const startOfDay = new Date(now);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);

        let attendance = await Attendance.findOne({
            employee: employeeId,
            date: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });

        if (attendance) {
            return res.status(400).json({
                message: 'You have already checked in today'
            });
        }

        attendance = await Attendance.create({
            employee: employeeId,
            date: startOfDay,
            checkIn: now,
            status: 'Present'
        });

        res.status(201).json({
            message: 'Check-in successful',
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const checkOut = async (req, res) => {
    try {
        const employeeId = req.user.employee;

        if (!employeeId) {
            return res.status(400).json({
                message: 'No employee profile linked to this account'
            });
        }

        const now = new Date();

        const startOfDay = new Date(now);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);

        const attendance = await Attendance.findOne({
            employee: employeeId,
            date: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });

        if (!attendance) {
            return res.status(404).json({
                message: 'Please check in first'
            });
        }

        if (attendance.checkOut) {
            return res.status(400).json({
                message: 'You have already checked out today'
            });
        }

        attendance.checkOut = now;

        const duration =
            (attendance.checkOut - attendance.checkIn) / (1000 * 60 * 60);

        attendance.totalHours = Number(duration.toFixed(2));

        if (attendance.totalHours < 4) {
            attendance.status = 'Half Day';
        }

        await attendance.save();

        res.status(200).json({
            message: 'Check-out successful',
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMyAttendance = async (req, res) => {
    try {
        const employeeId = req.user.employee;

        if (!employeeId) {
            return res.status(400).json({
                message: 'No employee profile linked to this account'
            });
        }

        const attendance = await Attendance.find({
            employee: employeeId
        }).sort({ date: -1 });

        res.status(200).json({
            count: attendance.length,
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find()
            .populate('employee', 'firstName lastName employeeId')
            .sort({ date: -1 });

        res.status(200).json({
            count: attendance.length,
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMonthlyReport = async (req, res) => {
    try {
        const { month, year } = req.query;

        const selectedMonth = Number(month);
        const selectedYear = Number(year);

        if (
            !Number.isInteger(selectedMonth) ||
            selectedMonth < 1 ||
            selectedMonth > 12 ||
            !Number.isInteger(selectedYear) ||
            selectedYear < 2000
        ) {
            return res.status(400).json({
                message: 'Please provide a valid month and year'
            });
        }

        const startDate = new Date(selectedYear, selectedMonth - 1, 1);
        const endDate = new Date(selectedYear, selectedMonth, 1);

        const report = await Attendance.find({
            date: {
                $gte: startDate,
                $lt: endDate
            }
        })
            .populate('employee', 'firstName lastName employeeId')
            .sort({ date: -1 });

        res.status(200).json({
            month: selectedMonth,
            year: selectedYear,
            count: report.length,
            report
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    checkIn,
    checkOut,
    getMyAttendance,
    getAllAttendance,
    getMonthlyReport
};