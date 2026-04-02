const Transaction = require("../models/Transaction");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const { transactionSchema } = require("../utils/validate");

// GET ALL TRANSACTIONS
exports.getTransactions = catchAsync(async (req, res) => {
    const { type, category, startDate, endDate } = req.query;

    let filter = {
        createdBy: req.session.userId,
        isDeleted: false
    };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
        filter.date = {};
        if (startDate) filter.date.$gte = new Date(startDate);
        if (endDate) filter.date.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(filter)
        .sort({ createdAt: -1 });

    res.json({
        count: transactions.length,
        data: transactions
    });
});

// CREATE TRANSACTION
exports.createTransaction = catchAsync(async (req, res, next) => {
    const { error } = transactionSchema.validate(req.body);
    if (error) {
        return next(new AppError(error.details[0].message, 400));
    }

    const { amount, type, category, description, date } = req.body;

    const transaction = await Transaction.create({
        amount,
        type,
        category,
        description,
        date,
        createdBy: req.session.userId
    });

    res.status(201).json(transaction);
});

// UPDATE TRANSACTION
exports.updateTransaction = catchAsync(async (req, res, next) => {
    const { error } = transactionSchema.validate(req.body);
    if (error) {
        return next(new AppError(error.details[0].message, 400));
    }

    const { id } = req.params;
    const { amount, type, category, description, date } = req.body;

    const updates = {};
    if (amount !== undefined) updates.amount = amount;
    if (type) updates.type = type;
    if (category) updates.category = category;
    if (description !== undefined) updates.description = description;
    if (date) updates.date = date;

    const transaction = await Transaction.findOneAndUpdate(
        { _id: id, createdBy: req.session.userId, isDeleted: false },
        updates,
        { new: true, runValidators: true }
    );

    if (!transaction) {
        return next(new AppError("Transaction not found", 404));
    }

    res.json(transaction);
});

// DELETE TRANSACTION (soft delete)
exports.deleteTransaction = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const transaction = await Transaction.findOneAndUpdate(
        { _id: id, createdBy: req.session.userId, isDeleted: false },
        { isDeleted: true },
        { new: true }
    );

    if (!transaction) {
        return next(new AppError("Transaction not found", 404));
    }

    res.json({ message: "Transaction deleted", transaction });
});