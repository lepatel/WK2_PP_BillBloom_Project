const expensesService = require("../services/expensesService");

async function createExpense(req, res, next) {
  try {
    const expense = await expensesService.createExpense(req.body);
    res.status(201).json(expense);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function getExpenses(req, res, next) {
  try {
    const expenses = await expensesService.getAllExpenses();
    res.status(200).json(expenses);
  } catch (error) {
    next(error);
  }
}

async function getExpense(req, res, next) {
  try {
    const expense = await expensesService.getExpenseById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.status(200).json(expense);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function getGroupExpenses(req, res, next) {
  try {
    const expenses = await expensesService.getExpensesByGroup(req.params.groupId);
    res.status(200).json(expenses);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function getPersonalExpenses(req, res, next) {
  try {
    const expenses = await expensesService.getPersonalExpensesByUser(req.params.userId);
    res.status(200).json(expenses);
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

async function deleteExpense(req, res, next) {
  try {
    await expensesService.deleteExpense(req.params.expenseId);
    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    if (!error.status) error.status = 400;
    next(error);
  }
}

module.exports = {
  createExpense,
  getExpenses,
  getExpense,
  getGroupExpenses,
  getPersonalExpenses,
  deleteExpense
};
