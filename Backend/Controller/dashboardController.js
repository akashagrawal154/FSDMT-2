
const Employee = require('../models/Employee');
const Department = require('../models/Department');
const Attendance = require('../models/Attendance');
const Leave = require('../models/Leave');
const Payroll = require('../models/Payroll');

const getDashboardStats = async (req, res) => {
    try {
        const now = new Date();

        const startOfDay = new Date(now);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(now);
        endOfDay.setHours(23, 59, 59, 999);

        const month = now.getMonth() + 1;
        const year = now.getFullYear();

        const [
            totalEmployees,
            activeEmployees,
            inactiveEmployees,
            totalDepartments,
            presentToday,
            pendingLeaves,
            monthlyPayroll,
            departmentStats
        ] = await Promise.all([
            Employee.countDocuments(),

            Employee.countDocuments({
                status: 'active'
            }),

            Employee.countDocuments({
                status: 'inactive'
            }),

            Department.countDocuments(),

            Attendance.countDocuments({
                date: {
                    $gte: startOfDay,
                    $lte: endOfDay
                },
                status: 'Present'
            }),

            Leave.countDocuments({
                status: 'Pending'
            }),

            Payroll.find({
                month,
                year
            }),

            Employee.aggregate([
                {
                    $group: {
                        _id: '$department',
                        employeeCount: { $sum: 1 }
                    }
                },
                {
                    $lookup: {
                        from: 'departments',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'department'
                    }
                },
                {
                    $unwind: {
                        path: '$department',
                        preserveNullAndEmptyArrays: true
                    }
                },
                {
                    $project: {
                        _id: 0,
                        department: {
                            $ifNull: [
                                '$department.departmentName',
                                'Unassigned'
                            ]
                        },
                        employeeCount: 1
                    }
                }
            ])
        ]);

        const totalPayroll = monthlyPayroll.reduce(
            (sum, item) => sum + item.netSalary,
            0
        );

        const paidPayroll = monthlyPayroll
            .filter(item => item.paymentStatus === 'Paid')
            .reduce((sum, item) => sum + item.netSalary, 0);

        const pendingPayroll = monthlyPayroll
            .filter(item => item.paymentStatus === 'Pending')
            .reduce((sum, item) => sum + item.netSalary, 0);

        const absentToday = Math.max(
            0,
            activeEmployees - presentToday
        );

        res.status(200).json({
            message: 'Dashboard statistics fetched successfully',

            employees: {
                total: totalEmployees,
                active: activeEmployees,
                inactive: inactiveEmployees
            },

            departments: {
                total: totalDepartments,
                statistics: departmentStats
            },

            attendance: {
                presentToday,
                absentToday
            },

            leaves: {
                pending: pendingLeaves
            },

            payroll: {
                month,
                year,
                total: totalPayroll,
                paid: paidPayroll,
                pending: pendingPayroll
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};
