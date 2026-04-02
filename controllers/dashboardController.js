const Transaction = require("../models/Transaction");
const catchAsync = require("../utils/catchAsync");

// GET SUMMARY
exports.getSummary = catchAsync(async (req, res) => {
    const summary = await Transaction.aggregate([
        { $match: { createdBy: req.session.userId, isDeleted: false } },
        {
            $group: {
                _id: null,
                totalIncome: {
                    $sum: { $cond: [{ $eq: ["$type", "income"] }, "$amount", 0] }
                },
                totalExpenses: {
                    $sum: { $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0] }
                },
                balance: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "income"] },
                            "$amount",
                            { $multiply: ["$amount", -1] }
                        ]
                    }
                }
            }
        }
    ]);

    res.json(summary[0] || { totalIncome: 0, totalExpenses: 0, balance: 0 });
});


// GET CATEGORY-WISE
exports.getCategoryWise = catchAsync(async (req, res) => {
    const categories = await Transaction.aggregate([
        { $match: { createdBy: req.session.userId, isDeleted: false } },
        {
            $group: {
                _id: { category: "$category", type: "$type" },
                amount: { $sum: "$amount" }
            }
        }
    ]);

    res.json(categories);
});


// GET MONTHLY
exports.getMonthly = catchAsync(async (req, res) => {
    const monthly = await Transaction.aggregate([
        { $match: { createdBy: req.session.userId, isDeleted: false } },
        {
            $group: {
                _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
                income: {
                    $sum: { $cond: [{ $eq: ["$type", "income"] }, "$amount", 0] }
                },
                expenses: {
                    $sum: { $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0] }
                }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    res.json(monthly);
});


// GET RECENT
exports.getRecent = catchAsync(async (req, res) => {
    const recent = await Transaction.find({
        createdBy: req.session.userId,
        isDeleted: false
    })
        .sort({ createdAt: -1 })
        .limit(10);

    res.json(recent);
});