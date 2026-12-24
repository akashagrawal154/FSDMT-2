
const helmet = require("helmet");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());
app.use(helmet());

const employeeRoutes = require("./Routes/employeeRoutes");
app.use("/api/employees", employeeRoutes);

const departmentRoutes = require("./Routes/departmentRoutes");
app.use("/api/departments", departmentRoutes);

const attendanceRoutes = require("./Routes/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);

const leaveRoutes = require("./Routes/leaveRoutes");
app.use("/api/leaves", leaveRoutes);

const payrollRoutes = require("./Routes/payrollRoutes");
app.use("/api/payroll", payrollRoutes);

const dashboardRoutes = require("./Routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoutes);

const authRoutes = require("./Routes/authRoutes");
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Employee Management System API is Running");
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

if (require.main === module) {
    startServer().catch((error) => {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    });
}

module.exports = app;
