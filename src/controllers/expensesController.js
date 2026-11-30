'use strict';

const expensesService = require('../services/expensesService');
const { getOneUser } = require('../services/usersService');

const isValid = (exp) => {
  if (!exp) {
    return false;
  }

  if (!Number.isInteger(exp.userId) || !Number.isInteger(exp.amount)) {
    return false;
  }

  if (
    typeof exp.spentAt !== 'string' ||
    typeof exp.title !== 'string' ||
    typeof exp.category !== 'string'
  ) {
    return false;
  }

  if (exp.title.trim().length === 0 || exp.category.trim().length === 0) {
    return false;
  }

  const dateField = new Date(exp.spentAt);

  if (Number.isNaN(dateField.getTime())) {
    return false;
  }

  if (exp.note !== undefined && typeof exp.note !== 'string') {
    return false;
  }

  return true;
};

const getAllExp = (req, res) => {
  let { userId, categories, from, to } = req.query;

  if (userId !== undefined) {
    userId = Number(userId);

    if (Number.isNaN(userId)) {
      userId = undefined;
    } else if (!getOneUser(userId)) {
      res.sendStatus(404);

      return;
    }
  }

  if (categories !== undefined && !Array.isArray(categories)) {
    categories = [categories];
  }

  if (from !== undefined) {
    from = new Date(from);

    if (Number.isNaN(from.getTime())) {
      from = undefined;
    }
  }

  if (to !== undefined) {
    to = new Date(to);

    if (Number.isNaN(to.getTime())) {
      to = undefined;
    }
  }

  const expenses = expensesService.getExpenses(userId, categories, from, to);

  res.json(expenses);
};

const createExp = (req, res) => {
  const newExp = req.body;

  if (!isValid(newExp)) {
    res.sendStatus(400);

    return;
  }

  const createdExpense = expensesService.createExpense(newExp);

  if (!createdExpense) {
    res.sendStatus(400);

    return;
  }

  res.status(201).json(createdExpense);
};

const getOneExp = (req, res) => {
  const expId = Number(req.params.id);

  if (Number.isNaN(expId)) {
    res.sendStatus(400);

    return;
  }

  const expense = expensesService.getOneExpense(expId);

  if (!expense) {
    res.sendStatus(404);

    return;
  }

  res.json(expense);
};

const deleteExp = (req, res) => {
  const expId = Number(req.params.id);
  const expense = expensesService.getOneExpense(expId);

  if (!expense) {
    res.sendStatus(404);

    return;
  }

  expensesService.removeExpense(expId);
  res.sendStatus(204);
};

const updateExp = (req, res) => {
  const expId = Number(req.params.id);
  const newExp = req.body;

  if (Number.isNaN(expId)) {
    res.sendStatus(400);

    return;
  }

  if (!newExp || Array.isArray(newExp)) {
    res.sendStatus(400);

    return;
  }

  const expToUpdate = expensesService.getOneExpense(expId);

  if (!expToUpdate) {
    res.sendStatus(404);

    return;
  }

  const changedExpense = { ...expToUpdate, ...newExp };

  if (!isValid(changedExpense)) {
    res.sendStatus(400);

    return;
  }

  const updated = expensesService.updateExpense(expId, changedExpense);

  if (!updated) {
    res.sendStatus(404);

    return;
  }

  res.json(updated);
};

module.exports = {
  getAllExp,
  createExp,
  getOneExp,
  deleteExp,
  updateExp,
};
