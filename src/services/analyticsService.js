const Expense = require("../models/Expense");
const Settlement = require("../models/Settlement");

async function getExpenseCategorySummary() {
  return Expense.aggregate([
    {
      $group: {
        _id: "$category",
        totalAmount: { $sum: "$amount" },
        count: { $sum: 1 }
      }
    },
    { $sort: { totalAmount: -1 } }
  ]);
}

async function getSettlementSummary() {
  return Settlement.aggregate([
    {
      $group: {
        _id: "$status",
        totalAmount: { $sum: "$amount" },
        count: { $sum: 1 }
      }
    },
    { $sort: { totalAmount: -1 } }
  ]);
}

module.exports = {
  getExpenseCategorySummary,
  getSettlementSummary
};
