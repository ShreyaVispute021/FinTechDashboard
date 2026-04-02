const express = require("express");
const router = express.Router();
const { isLoggedIn, hasRole } = require("../middleware/roleMiddleware");
const dashboardController = require("../controllers/dashboardController");

router.get("/summary", isLoggedIn, hasRole("analyst", "admin"), dashboardController.getSummary);

router.get("/by-category", isLoggedIn, hasRole("analyst", "admin"), dashboardController.getCategoryWise);

router.get("/monthly", isLoggedIn, hasRole("analyst", "admin"), dashboardController.getMonthly);

router.get("/recent", isLoggedIn, dashboardController.getRecent);

module.exports = router;