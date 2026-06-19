const express = require("express");
const expensesController = require("../controllers/expensesController");

const router = express.Router();

// GET    /api/expenses                       - fetch all expenses
router.get("/", expensesController.getExpenses);

// POST   /api/expenses                       - add a new expense
router.post("/", expensesController.createExpense);

// GET    /api/expenses/group/:groupId         - fetch all expenses for a group
router.get("/group/:groupId", expensesController.getGroupExpenses);

// GET    /api/expenses/personal/:userId       - fetch personal expenses by user
router.get("/personal/:userId", expensesController.getPersonalExpenses);

// DELETE /api/expenses/:expenseId             - delete an expense by ID
router.delete("/:expenseId", expensesController.deleteExpense);

// GET    /api/expenses/:id                   - fetch expense by ID
router.get("/:id", expensesController.getExpense);

module.exports = router;
