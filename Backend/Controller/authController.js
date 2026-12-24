const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const Employee = require('../models/Employee');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE || '1d'
        }
    );
};

// Employee Registration
const register = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        const employee = await Employee.findOne({
            email: email.toLowerCase().trim()
        });

        if (!employee) {
            return res.status(404).json({
                message: 'No employee record found with this email. Contact HR.'
            });
        }

        if (employee.status !== 'Active') {
            return res.status(403).json({
                message: 'Inactive employees cannot register'
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { email: email.toLowerCase().trim() },
                { employee: employee._id }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'An account already exists for this email or employee'
            });
        }

        const user = await User.create({
            name: `${employee.firstName} ${employee.lastName}`,
            email: employee.email,
            password,
            role: 'Employee',
            employee: employee._id
        });

        const token = generateToken(user);

        res.status(201).json({
            message: 'Registration successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// User Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        }).select('+password');

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                message: 'Your account is inactive'
            });
        }

        if (user.employee) {
            const employee = await Employee.findById(user.employee);

            if (!employee || employee.status !== 'Active') {
                return res.status(403).json({
                    message: 'Your employee account is inactive'
                });
            }
        }

        const token = generateToken(user);

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Logged In User
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate('employee');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Forgot Password
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: 'Email is required'
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        // Same response whether account exists or not
        const responseMessage =
            'If an account exists, a password reset email will be sent.';

        if (!user) {
            return res.status(200).json({
                message: responseMessage
            });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');

        user.resetPasswordToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

        await user.save();

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });

        const resetURL =
            `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        try {
            await transporter.sendMail({
                from: process.env.SMTP_USER,
                to: user.email,
                subject: 'Employee Management System - Password Reset',
                html: `
                    <h2>Password Reset Request</h2>
                    <p>You requested a password reset.</p>
                    <p>This link expires in 15 minutes.</p>
                    <a href="${resetURL}">Reset My Password</a>
                    <p>If you did not request this, ignore this email.</p>
                `
            });
        } catch (emailError) {
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();
            throw emailError;
        }

        res.status(200).json({
            message: responseMessage
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to send reset email. Please try again.'
        });
    }
};


// Reset Password
const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password || password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters'
            });
        }

        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() }
        }).select('+resetPasswordToken +resetPasswordExpire');

        if (!user) {
            return res.status(400).json({
                message: 'Invalid or expired reset link'
            });
        }

        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        res.status(200).json({
            message: 'Password reset successful. Please login.'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Unable to reset password'
        });
    }
};

module.exports = {
    register,
    login,
    getMe,
    forgotPassword,
    resetPassword
};
