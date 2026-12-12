'use strict';

const express = require('express');

function createServer() {
  const app = express();

  app.use(express.json());

  let users = [];
  let expenses = [];

  let nextUserId = 1;
  let nextExpenseId = 1;

  app.get('/users', (req, res) => {
    res.send(users);
  });

  app.post('/users', (req, res) => {
    const { name } = req.body || {};

    if (!name) {
      return res.status(400).send({ error: 'Name is required' });
    }

    const id = nextUserId++;
    const newUser = { id, name };

    users.push(newUser);
    res.status(201).send(newUser);
  });

  app.get('/users/:id', (req, res) => {
    const id = Number(req.params.id);

    const user = users.find((item) => item.id === id);

    if (!user) {
      return res.status(404).send({ error: 'User not found' });
    }

    res.status(200).send(user);
  });

  app.patch('/users/:id', (req, res) => {
    const { name } = req.body || {};
    const id = Number(req.params.id);

    if (!name) {
      return res.status(400).send({ error: 'Name is required' });
    }

    const user = users.find((item) => item.id === id);

    if (!user) {
      return res.status(404).send({ error: 'User not found' });
    }

    Object.assign(user, { name });
    res.status(200).send(user);
  });

  app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);

    const user = users.find((item) => item.id === id);

    if (!user) {
      return res.status(404).send({ error: 'User not found' });
    }

    const newUsersList = users.filter((item) => item.id !== id);

    users = newUsersList;
    res.status(204).end();
  });

  app.get('/expenses', (req, res) => {
    const { userId, categories, from, to } = req.query;

    const categoriesArray = categories ? [].concat(categories) : [];

    const filteredExpenses = expenses.filter((expense) => {
      const spentAt = new Date(expense.spentAt);

      const matchesUser = !userId || expense.userId === Number(userId);

      const matchesCategory =
        categoriesArray.length === 0 ||
        categoriesArray.includes(expense.category);

      const matchesFrom = !from || spentAt >= new Date(from);

      const matchesTo = !to || spentAt <= new Date(to);

      return matchesUser && matchesCategory && matchesFrom && matchesTo;
    });

    res.status(200).send(filteredExpenses);
  });

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body || {};

    if (!userId) {
      return res.status(400).send({ error: 'User ID is required' });
    }

    if (!spentAt) {
      return res.status(400).send({ error: 'Time spent is required' });
    }

    if (!title) {
      return res.status(400).send({ error: 'Title is required' });
    }

    if (typeof amount !== 'number') {
      return res.status(400).send({ error: 'Amount must be a number' });
    }

    if (!category) {
      return res.status(400).send({ error: 'Category is required' });
    }

    const user = users.find((item) => item.id === userId);

    if (!user) {
      return res.status(404).send({ error: 'User not found' });
    }

    const id = nextExpenseId++;

    const expense = {
      id,
      userId,
      spentAt,
      title,
      amount,
      category,
      note,
    };

    expenses.push(expense);

    res.status(201).send(expense);
  });

  app.get('/expenses/:id', (req, res) => {
    const id = Number(req.params.id);

    const currentExpense = expenses.find((item) => item.id === id);

    if (!currentExpense) {
      return res.status(404).send({ error: 'Not found' });
    }

    res.status(200).send(currentExpense);
  });

  app.patch('/expenses/:id', (req, res) => {
    const allowedFields = ['spentAt', 'title', 'amount', 'category', 'note'];

    const args = req.body || {};
    const expenseId = Number(req.params.id);

    const expense = expenses.find((item) => item.id === expenseId);

    if (!expense) {
      return res.status(404).send({ error: 'Not found' });
    }

    for (const field of allowedFields) {
      if (Object.hasOwn(args, field)) {
        expense[field] = args[field];
      }
    }

    res.status(200).send(expense);
  });

  app.delete('/expenses/:id', (req, res) => {
    const id = Number(req.params.id);

    const currentExpense = expenses.find((item) => item.id === id);

    if (!currentExpense) {
      return res.status(404).send({ error: 'Not found' });
    }

    const newExpenseList = expenses.filter((item) => item.id !== id);

    expenses = newExpenseList;
    res.status(204).end();
  });

  return app;
}

module.exports = {
  createServer,
};
