
const Employee = require('../models/Employee');
const Department = require('../models/Department');

// Add Employee
const addEmployee = async (req, res) => {
    try {
        const {
            employeeId,
            firstName,
            lastName,
            email,
            phone,
            address,
            designation,
            department,
            joiningDate,
            employmentType,
            status
        } = req.body;

        const existingEmployee = await Employee.findOne({
            $or: [
                { employeeId },
                { email }
            ]
        });

        if (existingEmployee) {
            return res.status(400).json({
                message: 'Employee ID or Email already exists'
            });
        }

        const departmentExists = await Department.findById(department);

        if (!departmentExists) {
            return res.status(404).json({
                message: 'Department not found'
            });
        }

        const employee = await Employee.create({
            employeeId,
            firstName,
            lastName,
            email,
            phone,
            address,
            designation,
            department,
            joiningDate,
            employmentType,
            status
        });

        res.status(201).json({
            message: 'Employee added successfully',
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Employees with Search and Filter
const getEmployees = async (req, res) => {
    try {
        const { search, department, status, designation } = req.query;

        let filter = {};

        if (search) {
            filter.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { employeeId: { $regex: search, $options: 'i' } }
            ];
        }

        if (department) filter.department = department;
        if (status) filter.status = status;
        if (designation) filter.designation = designation;

        const employees = await Employee.find(filter)
            .populate('department', 'departmentName')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: employees.length,
            employees
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Employee by ID
const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
            .populate('department', 'departmentName');

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json(employee);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Employee
const updateEmployee = async (req, res) => {
    try {
        const allowedFields = [
            'firstName',
            'lastName',
            'email',
            'phone',
            'address',
            'designation',
            'department',
            'joiningDate',
            'employmentType',
            'status'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (updates.department) {
            const departmentExists = await Department.findById(
                updates.department
            );

            if (!departmentExists) {
                return res.status(404).json({
                    message: 'Department not found'
                });
            }
        }

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).populate('department', 'departmentName');

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee updated successfully',
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Employee
const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(
            req.params.id
        );

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
