const {
  getAllExpenses,
  getExpenseByUserId,
  postNewExpense,
  deleteExpense,
  updateExpense,
  getExpenseById,
} = require('../services/expensesService.js');
const { getUsersById } = require('../services/usersService.js');

function getExpensesController(req, res) {
  const expenses = req.app.locals.expenses;
  const { userId, from, to, categories } = req.query;

  let filteredExpenses = expenses;

  if (userId) {
    filteredExpenses = filteredExpenses.filter(
      (expense) => expense.userId === Number(userId),
    );
  }

  if (from) {
    filteredExpenses = filteredExpenses.filter(
      (expense) => new Date(expense.spentAt) >= new Date(from),
    );
  }

  if (to) {
    filteredExpenses = filteredExpenses.filter(
      (expense) => new Date(expense.spentAt) <= new Date(to),
    );
  }

  if (categories) {
    filteredExpenses = filteredExpenses.filter(
      (expense) => expense.category === categories,
    );
  }

  res.status(200).json(getAllExpenses(filteredExpenses));
}

function getExpenseController(req, res) {
  const expenses = req.app.locals.expenses;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: 'Id is required',
    });
  }

  const expense = getExpenseById(expenses, Number(id));

  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  res.status(200).json(expense);
}

function getExpenseByUserIdController(req, res) {
  const users = req.app.locals.users;
  const expenses = req.app.locals.expenses;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: 'UserId is required',
    });
  }

  const user = getUsersById(users, Number(id));

  if (!user) {
    return res.status(404).json({
      message: 'User not found',
    });
  }

  const expense = getExpenseByUserId(expenses, Number(id));

  if (!expense) {
    return res.status(404).json({ message: 'Expense not found' });
  }

  res.status(200).json(expense);
}

function addNewExpenseController(req, res) {
  const users = req.app.locals.users;
  const expenses = req.app.locals.expenses;
  const expensesDate = req.body;

  if (!expensesDate) {
    return res.status(400).json({
      message: 'Request body is required',
    });
  }

  const { userId, spentAt, title, amount, category, note } = expensesDate;

  if (
    userId === undefined ||
    !spentAt ||
    !title ||
    amount === undefined ||
    !category ||
    note === undefined
  ) {
    return res.status(400).json({
      message: 'Reqiured fields are misasing',
    });
  }

  const user = getUsersById(users, Number(userId));

  if (!user) {
    return res.status(400).json({
      message: 'User not found',
    });
  }

  const newExpense = postNewExpense(expenses, expensesDate);

  return res.status(201).json(newExpense);
}

function deleteExpenseController(req, res) {
  const expenses = req.app.locals.expenses;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: 'Id is required',
    });
  }

  const expenseToDelete = deleteExpense(expenses, Number(id));

  if (!expenseToDelete) {
    return res.status(404).json({
      message: 'expense not found',
    });
  }

  res.status(204).send();
}

function updateExpenseController(req, res) {
  const expenses = req.app.locals.expenses;
  const { id } = req.params;
  const newExpenseDate = req.body;

  if (!newExpenseDate) {
    return res.status(400).json({
      message: 'Request body is required',
    });
  }

  if (!id) {
    return res.status(400).json({
      message: 'Id is required',
    });
  }

  const expense = getExpenseById(expenses, Number(id));

  if (!expense) {
    return res.status(404).json({
      message: 'Expense not found',
    });
  }

  if (Object.keys(newExpenseDate).length === 0) {
    return res.status(400).json({
      message: 'No data provided',
    });
  }

  const updatedExpense = updateExpense(expenses, Number(id), newExpenseDate);

  if (!updatedExpense) {
    return res.status(404).json({
      message: 'Expense not found',
    });
  }

  return res.status(200).json(updatedExpense);
}

module.exports = {
  getExpensesController,
  getExpenseByUserIdController,
  addNewExpenseController,
  deleteExpenseController,
  updateExpenseController,
  getExpenseController,
};
