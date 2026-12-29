'use strict';

const express = require('express');

function createServer() {
  const app = express();

  let users = [];
  let expenses = [];
  let nextUserId = 1;
  let nextExpenseId = 1;

  app.use(express.json());

  const findUser = (id) => users.find((user) => user.id === Number(id));
  const findExpense = (id) => {
    return expenses.find((expense) => expense.id === Number(id));
  };

  const isValidId = (id) => /^\d+$/.test(id);

  app.get('/users', (req, res) => {
    res.send(users);
  });

  app.post('/users', (req, res) => {
    const { name } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
      res.status(400).send({ message: 'Name is required' });

      return;
    }

    const newUser = {
      id: nextUserId++,
      name,
    };

    users.push(newUser);
    res.status(201).send(newUser);
  });

  app.get('/users/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
      res.status(400).send({ message: 'Invalid id' });

      return;
    }

    const user = findUser(req.params.id);

    if (!user) {
      res.status(404).send({ message: 'User not found' });

      return;
    }

    res.send(user);
  });

  app.delete('/users/:id', (req, res) => {
    const user = findUser(req.params.id);

    if (!user) {
      res.status(404).send({ message: 'User not found' });

      return;
    }

    users = users.filter(({ id }) => id !== user.id);
    res.sendStatus(204);
  });

  app.patch('/users/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
      res.status(400).send({ message: 'Invalid id' });

      return;
    }

    const user = findUser(req.params.id);

    if (!user) {
      res.status(404).send({ message: 'User not found' });

      return;
    }

    const { name } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
      res.status(400).send({ message: 'Name is required' });

      return;
    }

    Object.assign(user, { name });
    res.send(user);
  });

  app.get('/expenses', (req, res) => {
    const { userId, categories, from, to } = req.query;
    let result = expenses;

    if (userId) {
      result = result.filter((expense) => expense.userId === Number(userId));
    }

    if (categories) {
      const list = Array.isArray(categories) ? categories : [categories];

      result = result.filter((expense) => list.includes(expense.category));
    }

    if (from) {
      const fromDate = new Date(from);

      result = result.filter(
        (expense) => new Date(expense.spentAt) >= fromDate,
      );
    }

    if (to) {
      const toDate = new Date(to);

      result = result.filter((expense) => new Date(expense.spentAt) <= toDate);
    }

    res.send(result);
  });

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body;

    if (
      !Number.isInteger(Number(userId)) ||
      userId === undefined ||
      userId === null ||
      !spentAt ||
      !title ||
      typeof amount !== 'number' ||
      !category
    ) {
      res.status(400).send({ message: 'Required parameters are missing' });

      return;
    }

    if (!findUser(userId)) {
      res.status(400).send({ message: 'User not found' });

      return;
    }

    const newExpense = {
      id: nextExpenseId++,
      userId: Number(userId),
      spentAt,
      title,
      amount,
      category,
      note,
    };

    expenses.push(newExpense);
    res.status(201).send(newExpense);
  });

  app.get('/expenses/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
      res.status(400).send({ message: 'Invalid id' });

      return;
    }

    const expense = findExpense(req.params.id);

    if (!expense) {
      res.status(404).send({ message: 'Expense not found' });

      return;
    }

    res.send(expense);
  });

  app.delete('/expenses/:id', (req, res) => {
    const expense = findExpense(req.params.id);

    if (!expense) {
      res.status(404).send({ message: 'Expense not found' });

      return;
    }

    expenses = expenses.filter(({ id }) => id !== expense.id);
    res.sendStatus(204);
  });

  app.patch('/expenses/:id', (req, res) => {
    if (!isValidId(req.params.id)) {
      res.status(400).send({ message: 'Invalid id' });

      return;
    }

    const expense = findExpense(req.params.id);

    if (!expense) {
      res.status(404).send({ message: 'Expense not found' });

      return;
    }

    const allowedFields = ['spentAt', 'title', 'amount', 'category', 'note'];
    const hasUpdates = allowedFields.some((field) => {
      return req.body[field] !== undefined;
    });

    if (!hasUpdates) {
      res.status(400).send({ message: 'Nothing to update' });

      return;
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        expense[field] = req.body[field];
      }
    });

    res.send(expense);
  });

  return app;
}

module.exports = {
  createServer,
};
