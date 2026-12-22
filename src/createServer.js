'use strict';

const express = require('express');

function createServer() {
  const app = express();
  const users = [];
  const expenses = [];
  let nextUserId = 1;
  let nextExpenseId = 1;

  app.use(express.json());

  app.get('/users', (req, res) => {
    res.json(users);
  });

  app.post('/users', (req, res) => {
    const { name } = req.body || {};

    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ message: 'Name is required' });
    }

    const user = { id: nextUserId, name };

    nextUserId += 1;
    users.push(user);

    return res.status(201).json(user);
  });

  app.get('/users/:id', (req, res) => {
    const user = users.find(({ id }) => id === Number(req.params.id));

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json(user);
  });

  app.patch('/users/:id', (req, res) => {
    const user = users.find(({ id }) => id === Number(req.params.id));

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { name } = req.body || {};

    if (typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ message: 'Name is required' });
    }

    user.name = name;

    return res.json(user);
  });

  app.delete('/users/:id', (req, res) => {
    const userIndex = users.findIndex(({ id }) => id === Number(req.params.id));

    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    users.splice(userIndex, 1);

    return res.status(204).end();
  });

  app.get('/expenses', (req, res) => {
    const { userId, categories, from, to } = req.query;
    let categoryList = null;

    if (categories !== undefined) {
      categoryList = (Array.isArray(categories) ? categories : [categories])
        .join(',')
        .split(',');
    }

    const fromTime = from === undefined ? null : Date.parse(from);
    const toTime = to === undefined ? null : Date.parse(to);

    if (
      (userId !== undefined && !Number.isInteger(Number(userId))) ||
      (from !== undefined && Number.isNaN(fromTime)) ||
      (to !== undefined && Number.isNaN(toTime))
    ) {
      return res.status(400).json({ message: 'Invalid filter parameter' });
    }

    const filteredExpenses = expenses.filter((expense) => {
      const spentAt = Date.parse(expense.spentAt);

      return (
        (userId === undefined || expense.userId === Number(userId)) &&
        (categoryList === null || categoryList.includes(expense.category)) &&
        (fromTime === null || spentAt >= fromTime) &&
        (toTime === null || spentAt <= toTime)
      );
    });

    return res.json(filteredExpenses);
  });

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body || {};

    if (
      !Number.isInteger(userId) ||
      typeof spentAt !== 'string' ||
      Number.isNaN(Date.parse(spentAt)) ||
      typeof title !== 'string' ||
      title.trim() === '' ||
      typeof amount !== 'number' ||
      !Number.isFinite(amount) ||
      typeof category !== 'string' ||
      category.trim() === '' ||
      (note !== undefined && typeof note !== 'string')
    ) {
      return res.status(400).json({ message: 'Invalid expense data' });
    }

    if (!users.some(({ id }) => id === userId)) {
      return res.status(404).json({ message: 'User not found' });
    }

    const expense = {
      id: nextExpenseId,
      userId,
      spentAt,
      title,
      amount,
      category,
      ...(note === undefined ? {} : { note }),
    };

    nextExpenseId += 1;
    expenses.push(expense);

    return res.status(201).json(expense);
  });

  app.get('/expenses/:id', (req, res) => {
    const expense = expenses.find(({ id }) => id === Number(req.params.id));

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    return res.json(expense);
  });

  app.patch('/expenses/:id', (req, res) => {
    const expense = expenses.find(({ id }) => id === Number(req.params.id));

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    const updates = req.body || {};
    const allowedFields = ['spentAt', 'title', 'amount', 'category', 'note'];

    if (
      Object.keys(updates).some((field) => !allowedFields.includes(field)) ||
      (updates.spentAt !== undefined &&
        (typeof updates.spentAt !== 'string' ||
          Number.isNaN(Date.parse(updates.spentAt)))) ||
      (updates.title !== undefined &&
        (typeof updates.title !== 'string' || updates.title.trim() === '')) ||
      (updates.amount !== undefined &&
        (typeof updates.amount !== 'number' ||
          !Number.isFinite(updates.amount))) ||
      (updates.category !== undefined &&
        (typeof updates.category !== 'string' ||
          updates.category.trim() === '')) ||
      (updates.note !== undefined && typeof updates.note !== 'string')
    ) {
      return res.status(400).json({ message: 'Invalid expense data' });
    }

    Object.assign(expense, updates);

    return res.json(expense);
  });

  app.delete('/expenses/:id', (req, res) => {
    const expenseIndex = expenses.findIndex(
      ({ id }) => id === Number(req.params.id),
    );

    if (expenseIndex === -1) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    expenses.splice(expenseIndex, 1);

    return res.status(204).end();
  });

  return app;
}

module.exports = {
  createServer,
};
