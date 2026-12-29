const expensServices = require('../services/expensServices');
const userServices = require('../services/userServeces');
const get = (req, res) => {
  const { userId, categories, from, to } = req.query;

  if (from !== undefined) {
    const fromTime = Date.parse(from);

    if (Number.isNaN(fromTime)) {
      return res.sendStatus(400);
    }
  }

  if (to !== undefined) {
    const toTime = Date.parse(to);

    if (Number.isNaN(toTime)) {
      return res.sendStatus(400);
    }
  }

  const result = expensServices.getExpenses(userId, categories, from, to);

  return res.status(200).json(result);
};

const getById = (req, res) => {
  const expenseId = Number(req.params.id);

  if (!Number.isInteger(expenseId) || expenseId < 0) {
    return res.sendStatus(400);
  }

  const expens = expensServices.getExpensesById(expenseId);

  if (!expens) {
    return res.sendStatus(404);
  }

  return res.status(200).json(expens);
};

const createExpens = (req, res) => {
  const { body } = req;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.sendStatus(400);
  }

  const { userId, spentAt, title, amount, category, note } = body;

  const parsedUserId = Number(userId);

  const user = userServices.getUserById(parsedUserId);

  if (!Number.isInteger(parsedUserId) || !user) {
    return res.sendStatus(400);
  }

  if (
    typeof title !== 'string' ||
    !title.trim() ||
    typeof category !== 'string' ||
    !category.trim() ||
    typeof amount !== 'number' ||
    Number.isNaN(amount) ||
    !spentAt
  ) {
    return res.sendStatus(400);
  }

  const expens = expensServices.createExpens(
    parsedUserId,
    spentAt,
    title,
    amount,
    category,
    note,
  );

  return res.status(201).json(expens);
};

const updateExpense = (req, res) => {
  const userId = Number(req.params.id);

  if (!userId) {
    res.sendStatus(400);

    return;
  }

  const { body } = req;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.sendStatus(400);

    return;
  }

  const { title } = body;

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return res.sendStatus(400);
  }

  const expens = expensServices.getExpensesById(userId);

  if (!expens) {
    res.sendStatus(404);

    return;
  }

  const updatedExpense = expensServices.updateExpense(
    expens,
    title,
    expens.id,
    expens.userId,
  );

  return res.status(200).json(updatedExpense);
};

const deleteExpens = (req, res) => {
  const expensId = Number(req.params.id);

  if (!Number.isInteger(expensId) || expensId <= 0) {
    return res.sendStatus(400);
  }

  const isDeleted = expensServices.deleteExpense(expensId);

  if (!isDeleted) {
    return res.sendStatus(404);
  }

  return res.sendStatus(204);
};

module.exports = {
  get,
  getById,
  createExpens,
  updateExpense,
  deleteExpens,
};
