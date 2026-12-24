
const mongoose = require('mongoose');

const payrollSchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employee',
        required: true
    },

    month: {
        type: Number,
        required: true,
        min: 1,
        max: 12
    },

    year: {
        type: Number,
        required: true,
        min: 2000
    },

    basicSalary: {
        type: Number,
        required: true,
        min: 0
    },

    allowances: {
        type: Number,
        default: 0,
        min: 0
    },

    deductions: {
        type: Number,
        default: 0,
        min: 0
    },

    grossSalary: {
        type: Number,
        default: 0
    },

    netSalary: {
        type: Number,
        default: 0
    },

    paymentStatus: {
        type: String,
        enum: ['Pending', 'Paid'],
        default: 'Pending'
    },

    paidAt: {
        type: Date,
        default: null
    },

    generatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

}, {
    timestamps: true
});

payrollSchema.pre('validate', function () {
    this.grossSalary = this.basicSalary + this.allowances;
    this.netSalary = this.grossSalary - this.deductions;
});

payrollSchema.index(
    { employee: 1, month: 1, year: 1 },
    { unique: true }
);

module.exports = mongoose.model('Payroll', payrollSchema);
