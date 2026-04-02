const express = require("express");
const router = express.Router();
const { isLoggedIn, hasRole } = require("../middleware/roleMiddleware");
const transactionController = require("../controllers/transactionController");

router.get("/", isLoggedIn, transactionController.getTransactions);

router.post("/", isLoggedIn, hasRole("admin"), transactionController.createTransaction);

router.put("/:id", isLoggedIn, hasRole("admin"), transactionController.updateTransaction);

router.delete("/:id", isLoggedIn, hasRole("admin"), transactionController.deleteTransaction);

module.exports = router;