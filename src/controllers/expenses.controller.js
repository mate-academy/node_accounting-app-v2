'use strict';

const expensesService = require('../services/expenses.service');
const usersService = require('../services/users.service');

function getAll(req, res) {
  const { userId, categories, from, to } = req.query;

  res.send(expensesService.getAll({ userId, categories, from, to }));
}

function getOne(req, res) {
  const id = Number(req.params.id);
  const expense = expensesService.getById(id);

  if (!expense) {
    res.sendStatus(404);

    return;
  }

  res.send(expense);
}

function add(req, res) {
  const { userId, spentAt, title, amount, category, note } = req.body;

  const isValid =
    typeof userId === 'number' &&
    usersService.getById(userId) &&
    typeof spentAt === 'string' &&
    spentAt &&
    typeof title === 'string' &&
    title &&
    typeof amount === 'number' &&
    typeof category === 'string' &&
    category;

  if (!isValid) {
    res.sendStatus(400);

    return;
  }

  const expense = expensesService.create({
    userId,
    spentAt,
    title,
    amount,
    category,
    note,
  });

  res.status(201).send(expense);
}

function remove(req, res) {
  const id = Number(req.params.id);

  if (!expensesService.getById(id)) {
    res.sendStatus(404);

    return;
  }

  expensesService.remove(id);
  res.sendStatus(204);
}

function update(req, res) {
  const id = Number(req.params.id);

  if (!expensesService.getById(id)) {
    res.sendStatus(404);

    return;
  }

  const { spentAt, title, amount, category, note } = req.body;
  const data = {};

  if (spentAt !== undefined) {
    data.spentAt = spentAt;
  }

  if (title !== undefined) {
    data.title = title;
  }

  if (amount !== undefined) {
    data.amount = amount;
  }

  if (category !== undefined) {
    data.category = category;
  }

  if (note !== undefined) {
    data.note = note;
  }

  const expense = expensesService.update(id, data);

  res.send(expense);
}

module.exports = {
  getAll,
  getOne,
  add,
  remove,
  update,
};
