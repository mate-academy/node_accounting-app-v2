'use strict';

const express = require('express');

function createServer() {
  const app = express();

  app.use(express.json());

  const users = [];
  const expenses = [];

  let nextUserId = 1;
  let nextExpenseId = 1;

  app.get('/users', (req, res) => {
    res.send(users);
  });

  app.get('/expenses', (req, res) => {
    const { userId, from, to } = req.query;
    const categoriesParam = req.query.categories ?? req.query.category;

    let filteredExpenses = [...expenses];

    if (userId !== undefined) {
      const parsedUserId = Number(userId);

      if (typeof userId === 'string') {
        if (!Number.isInteger(parsedUserId) || parsedUserId <= 0) {
          res.sendStatus(400);

          return;
        }
      }

      filteredExpenses = filteredExpenses.filter(
        (expense) => expense.userId === parsedUserId,
      );
    }

    if (categoriesParam !== undefined) {
      const categoryList = Array.isArray(categoriesParam)
        ? categoriesParam
        : [categoriesParam];

      filteredExpenses = filteredExpenses.filter((expense) => {
        return categoryList.includes(expense.category);
      });
    }

    if (from !== undefined) {
      const fromTime = Date.parse(from);

      if (Number.isNaN(fromTime)) {
        res.sendStatus(400);

        return;
      }

      filteredExpenses = filteredExpenses.filter(
        (expense) => Date.parse(expense.spentAt) >= fromTime,
      );
    }

    if (to !== undefined) {
      const toTime = Date.parse(to);

      if (Number.isNaN(toTime)) {
        res.sendStatus(400);

        return;
      }

      filteredExpenses = filteredExpenses.filter(
        (expense) => Date.parse(expense.spentAt) <= toTime,
      );
    }

    res.status(200).json(filteredExpenses);
  });

  app.get('/users/:id', (req, res) => {
    const { id } = req.params;

    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
      res.sendStatus(400);

      return;
    }

    const user = users.find((item) => item.id === userId);

    if (!user) {
      res.sendStatus(404);

      return;
    }
    res.send(user);
  });

  app.get('/expenses/:id', (req, res) => {
    const { id } = req.params;

    const expenseId = Number(id);

    if (!Number.isInteger(expenseId) || expenseId <= 0) {
      res.sendStatus(400);

      return;
    }

    const expense = expenses.find((item) => item.id === expenseId);

    if (!expense) {
      res.sendStatus(404);

      return;
    }
    res.send(expense);
  });

  app.post('/users', (req, res) => {
    const { name } = req.body || {};

    if (typeof name !== 'string' || !name.trim()) {
      res.sendStatus(400);

      return;
    }

    const user = {
      name,
      id: nextUserId++,
    };

    users.push(user);
    res.status(201).send(user);
  });

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body || {};

    if (
      !userId ||
      !Number.isInteger(userId) ||
      userId <= 0 ||
      typeof spentAt !== 'string' ||
      !spentAt.trim() ||
      typeof title !== 'string' ||
      !title.trim() ||
      typeof amount !== 'number' ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      typeof category !== 'string' ||
      !category.trim()
    ) {
      res.sendStatus(400);

      return;
    }

    const userExists = users.some((user) => user.id === userId);

    if (!userExists) {
      res.sendStatus(400);

      return;
    }

    const expense = {
      id: nextExpenseId++,
      userId,
      spentAt,
      title,
      amount,
      category,
      note: note || '',
    };

    expenses.push(expense);
    res.status(201).send(expense);
  });

  app.delete('/users/:id', (req, res) => {
    const { id } = req.params;

    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
      res.sendStatus(400);

      return;
    }

    const userIndex = users.findIndex((user) => user.id === userId);

    if (userIndex === -1) {
      res.sendStatus(404);

      return;
    }

    users.splice(userIndex, 1);

    res.sendStatus(204);
  });

  app.delete('/expenses/:id', (req, res) => {
    const { id } = req.params;

    const expenseId = Number(id);

    if (!Number.isInteger(expenseId) || expenseId <= 0) {
      res.sendStatus(400);

      return;
    }

    const expenseIndex = expenses.findIndex(
      (expense) => expense.id === expenseId,
    );

    if (expenseIndex === -1) {
      res.sendStatus(404);

      return;
    }

    expenses.splice(expenseIndex, 1);

    res.sendStatus(204);
  });

  app.patch('/users/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body || {};

    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
      res.sendStatus(400);

      return;
    }

    const user = users.find((item) => item.id === userId);

    if (!user) {
      res.sendStatus(404);

      return;
    }

    if (typeof name !== 'string' || !name.trim()) {
      res.sendStatus(400);

      return;
    }

    Object.assign(user, { name });

    res.send(user);
  });

  app.patch('/expenses/:id', (req, res) => {
    const { id } = req.params;
    const { spentAt, title, amount, category, note } = req.body || {};
    const updates = {};

    const expenseId = Number(id);

    if (!Number.isInteger(expenseId) || expenseId <= 0) {
      res.sendStatus(400);

      return;
    }

    const expense = expenses.find((item) => item.id === expenseId);

    if (!expense) {
      res.sendStatus(404);

      return;
    }

    if (spentAt !== undefined) {
      if (typeof spentAt !== 'string' || spentAt.trim().length === 0) {
        res.sendStatus(400);

        return;
      }
      updates.spentAt = spentAt;
    }

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim().length === 0) {
        res.sendStatus(400);

        return;
      }
      updates.title = title;
    }

    if (amount !== undefined) {
      if (
        typeof amount !== 'number' ||
        !Number.isFinite(amount) ||
        amount <= 0
      ) {
        res.sendStatus(400);

        return;
      }

      updates.amount = amount;
    }

    if (category !== undefined) {
      if (typeof category !== 'string' || category.trim().length === 0) {
        res.sendStatus(400);

        return;
      }
      updates.category = category;
    }

    if (note !== undefined) {
      if (typeof note !== 'string' && note !== null) {
        res.sendStatus(400);

        return;
      }
      updates.note = note;
    }

    Object.assign(expense, updates);

    res.status(200).send(expense);
  });

  app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ error: 'No correct JSON format' });

      return;
    }

    next(err);
  });

  return app;
}

module.exports = {
  createServer,
};
