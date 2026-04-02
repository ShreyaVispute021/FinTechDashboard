const User = require("../models/User");
const bcrypt = require("bcryptjs");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

// REGISTER
exports.register = catchAsync(async (req, res, next) => {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        password: hashedPassword,
        role: "viewer"
    });

    req.session.userId = user._id;
    req.session.userRole = user.role;

    res.status(201).json({
        message: "User registered",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    });
});

// LOGIN
exports.login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, isActive: true });
    if (!user) {
        return next(new AppError("User not found", 404));
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return next(new AppError("Invalid password", 401));
    }
    req.session.userId = user._id;
    req.session.userRole = user.role;
    res.json({
        message: "Logged in",
        user: {
            id: user._id,
            username: user.username,
            role: user.role
        }
    });
});

// LOGOUT
exports.logout = (req, res) => {
    req.session.destroy();
    res.json({ message: "Logged out" });
};