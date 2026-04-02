const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { isLoggedIn, hasRole } = require("../middleware/roleMiddleware");
const catchAsync = require("../utils/catchAsync");

// Get all users
router.get("/", isLoggedIn, hasRole("admin"), catchAsync(async (req, res) => {
    const users = await User.find();
    res.json(users);
}));

// Update role / status
router.patch("/:id", isLoggedIn, hasRole("admin"), catchAsync(async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(user);
}));

module.exports = router;