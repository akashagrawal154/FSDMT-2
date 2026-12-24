
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. Please login."
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is missing."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id)
            .select("-password -resetPasswordToken -resetPasswordExpire");

        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: "User account is invalid or inactive."
            });
        }

        if (user.employee) {
            const Employee = require("../models/Employee");
            const employee = await Employee.findById(user.employee);

            if (!employee || employee.status !== "Active") {
                return res.status(403).json({
                    success: false,
                    message: "Employee account is inactive."
                });
            }
        }

        req.user = user;
        next();

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Session expired. Please login again."
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token."
            });
        }

        console.error(error.message);

        return res.status(500).json({
            success: false,
            message: "Authentication failed."
        });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to access this resource."
            });
        }

        next();
    };
};

module.exports = {
    protect,
    authorize
};
