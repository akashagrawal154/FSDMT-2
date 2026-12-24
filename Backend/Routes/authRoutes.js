
const { rateLimit } = require("express-rate-limit");
const express = require("express");
const { body, param, validationResult } = require("express-validator");
const router = express.Router();

const {
    register,
    login,
    getMe,
    forgotPassword,
    resetPassword
} = require("../Controller/authController");

const {
    protect,
    authorize
} = require("../Middleware/authMiddleware");

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        success: false,
        message: "Too many login attempts. Try again after 15 minutes."
    }
});

const forgotPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 3,
    message: {
        success: false,
        message: "Too many password reset requests. Try again after 15 minutes."
    }
});

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
};

const validateRegister = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address.")
        .normalizeEmail(),

    body("password")
        .isString()
        .isLength({ min: 8, max: 128 })
        .withMessage("Password must be between 8 and 128 characters."),

    validateRequest
];

const validateLogin = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address.")
        .normalizeEmail(),

    body("password")
        .isString()
        .notEmpty()
        .withMessage("Password is required."),

    validateRequest
];

const validateForgotPassword = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address.")
        .normalizeEmail(),

    validateRequest
];

const validateResetPassword = [
    param("token")
        .trim()
        .notEmpty()
        .withMessage("Reset token is required."),

    body("password")
        .isString()
        .isLength({ min: 8, max: 128 })
        .withMessage("Password must be between 8 and 128 characters."),

    validateRequest
];

router.post("/register", validateRegister, register);

router.post("/login", loginLimiter, validateLogin, login);

router.get("/me", protect, getMe);

router.post(
    "/forgot-password",
    forgotPasswordLimiter,
    validateForgotPassword,
    forgotPassword
);

router.put(
    "/reset-password/:token",
    validateResetPassword,
    resetPassword
);

router.get(
    "/admin-only",
    protect,
    authorize("Admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Admin access granted successfully"
        });
    }
);

module.exports = router;
