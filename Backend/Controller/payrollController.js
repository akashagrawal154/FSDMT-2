
const Payroll = require('../models/Payroll');
const Employee = require('../models/Employee');

const generatePayroll = async (req, res) => {
    try {
        const {
            employeeId,
            month,
            year,
            basicSalary,
            allowances = 0,
            deductions = 0
        } = req.body;

        if (
            !employeeId ||
            !Number.isInteger(Number(month)) ||
            Number(month) < 1 ||
            Number(month) > 12 ||
            !Number.isInteger(Number(year)) ||
            Number(year) < 2000 ||
            basicSalary === undefined
        ) {
            return res.status(400).json({
                message: 'Please provide valid employee, month, year and salary details'
            });
        }

        const salary = Number(basicSalary);
        const allowanceAmount = Number(allowances);
        const deductionAmount = Number(deductions);

        if (
            !Number.isFinite(salary) ||
            !Number.isFinite(allowanceAmount) ||
            !Number.isFinite(deductionAmount) ||
            salary < 0 ||
            allowanceAmount < 0 ||
            deductionAmount < 0 ||
            salary + allowanceAmount < deductionAmount
        ) {
            return res.status(400).json({
                message: 'Please provide valid salary amounts'
            });
        }

        const employee = await Employee.findById(employeeId);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        const payroll = await Payroll.create({
            employee: employeeId,
            month: Number(month),
            year: Number(year),
            basicSalary: salary,
            allowances: allowanceAmount,
            deductions: deductionAmount,
            generatedBy: req.user._id
        });

        res.status(201).json({
            message: 'Payroll generated successfully',
            payroll
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Payroll already exists for this employee and month'
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

const getAllPayroll = async (req, res) => {
    try {
        const payroll = await Payroll.find()
            .populate('employee', 'firstName lastName employeeId')
            .populate('generatedBy', 'name email')
            .sort({ year: -1, month: -1 });

        res.status(200).json({
            count: payroll.length,
            payroll
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMyPayslips = async (req, res) => {
    try {
        const employeeId = req.user.employee;

        if (!employeeId) {
            return res.status(400).json({
                message: 'No employee profile linked to this account'
            });
        }

        const payroll = await Payroll.find({
            employee: employeeId
        }).sort({ year: -1, month: -1 });

        res.status(200).json({
            count: payroll.length,
            payroll
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updatePaymentStatus = async (req, res) => {
    try {
        const { paymentStatus } = req.body;

        if (!['Paid', 'Pending'].includes(paymentStatus)) {
            return res.status(400).json({
                message: 'Payment status must be Paid or Pending'
            });
        }

        const payroll = await Payroll.findById(req.params.id);

        if (!payroll) {
            return res.status(404).json({
                message: 'Payroll record not found'
            });
        }

        payroll.paymentStatus = paymentStatus;
        payroll.paidAt = paymentStatus === 'Paid' ? new Date() : null;

        await payroll.save();

        res.status(200).json({
            message: 'Payment status updated successfully',
            payroll
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getPayrollByMonth = async (req, res) => {
    try {
        const month = Number(req.query.month);
        const year = Number(req.query.year);

        if (
            !Number.isInteger(month) ||
            month < 1 ||
            month > 12 ||
            !Number.isInteger(year) ||
            year < 2000
        ) {
            return res.status(400).json({
                message: 'Please provide a valid month and year'
            });
        }

        const payroll = await Payroll.find({ month, year })
            .populate('employee', 'firstName lastName employeeId')
            .sort({ createdAt: -1 });

        res.status(200).json({
            month,
            year,
            count: payroll.length,
            payroll
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    generatePayroll,
    getAllPayroll,
    getMyPayslips,
    updatePaymentStatus,
    getPayrollByMonth
};
