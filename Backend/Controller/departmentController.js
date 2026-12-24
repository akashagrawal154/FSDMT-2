
const Department = require('../models/Department');
const Employee = require('../models/Employee');
const mongoose = require('mongoose');

// Create Department
const createDepartment = async (req, res) => {
    try {
        const { departmentName, description, manager } = req.body;

        if (!departmentName) {
            return res.status(400).json({
                message: 'Department name is required'
            });
        }

        const existingDepartment = await Department.findOne({
            departmentName: departmentName.trim()
        });

        if (existingDepartment) {
            return res.status(400).json({
                message: 'Department already exists'
            });
        }

        if (manager) {
            if (!mongoose.isValidObjectId(manager)) {
                return res.status(400).json({
                    message: 'Invalid manager ID'
                });
            }

            const managerExists = await Employee.findById(manager);

            if (!managerExists) {
                return res.status(404).json({
                    message: 'Manager employee not found'
                });
            }
        }

        const department = await Department.create({
            departmentName,
            description,
            manager: manager || null
        });

        res.status(201).json({
            message: 'Department created successfully',
            department
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Departments
const getDepartments = async (req, res) => {
    try {
        const departments = await Department.find()
            .populate('manager', 'firstName lastName employeeId');

        res.status(200).json({
            count: departments.length,
            departments
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Department By ID
const getDepartmentById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid department ID'
            });
        }

        const department = await Department.findById(req.params.id)
            .populate('manager', 'firstName lastName employeeId');

        if (!department) {
            return res.status(404).json({
                message: 'Department not found'
            });
        }

        const employees = await Employee.find({
            department: department._id
        });

        res.status(200).json({
            department,
            employeeCount: employees.length,
            employees
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Department
const updateDepartment = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid department ID'
            });
        }

        const allowedFields = [
            'departmentName',
            'description',
            'manager'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (updates.manager) {
            if (!mongoose.isValidObjectId(updates.manager)) {
                return res.status(400).json({
                    message: 'Invalid manager ID'
                });
            }

            const managerExists = await Employee.findById(
                updates.manager
            );

            if (!managerExists) {
                return res.status(404).json({
                    message: 'Manager employee not found'
                });
            }
        }

        const department = await Department.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        ).populate('manager', 'firstName lastName employeeId');

        if (!department) {
            return res.status(404).json({
                message: 'Department not found'
            });
        }

        res.status(200).json({
            message: 'Department updated successfully',
            department
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Department
const deleteDepartment = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid department ID'
            });
        }

        const department = await Department.findById(req.params.id);

        if (!department) {
            return res.status(404).json({
                message: 'Department not found'
            });
        }

        const employeesExist = await Employee.exists({
            department: department._id
        });

        if (employeesExist) {
            return res.status(400).json({
                message: 'Cannot delete department with assigned employees'
            });
        }

        await Department.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: 'Department deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createDepartment,
    getDepartments,
    getDepartmentById,
    updateDepartment,
    deleteDepartment
};
