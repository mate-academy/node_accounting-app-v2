'use strict';

const express = require('express');

// const express = require('express');

function createServer() {
  // Use express to create a server
  // Add a routes to the server
  // Return the server (express app)

  const app = express();

  app.use(express.json());

  const users = [];
  let nextId = 1;

  const expenses = [];
  let nextExpenseId = 1;

  app.get('/users', (req, res) => {
    res.status(200).send(users);
  });

  app.get('/users/:id', (req, res) => {
    const user = users.find((u) => u.id === Number(req.params.id));

    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }

    res.status(200).send(user);
  });

  app.post('/users', (req, res) => {
    const { name } = req.body;

    if (!name) {
      return res.status(400).send({ message: 'Name is required' });
    }

    const user = { id: nextId++, name };

    users.push(user);

    res.status(201).send(user);
  });

  app.patch('/users/:id', (req, res) => {
    const user = users.find((u) => u.id === Number(req.params.id));

    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }

    Object.assign(user, req.body);

    res.status(200).send(user);
  });

  app.delete('/users/:id', (req, res) => {
    const index = users.findIndex((u) => u.id === Number(req.params.id));

    if (index === -1) {
      return res.status(404).send({ message: 'User not found' });
    }

    users.splice(index, 1);
    res.sendStatus(204);
  });

  app.get('/expenses', (req, res) => {
    const { userId, from, to, categories } = req.query;
    let result = [...expenses];

    if (userId) {
      result = result.filter((expence) => expence.userId === Number(userId));
    }

    if (from) {
      result = result.filter(
        (expence) => new Date(expence.spentAt) >= new Date(from),
      );
    }

    if (to) {
      result = result.filter(
        (expence) => new Date(expence.spentAt) <= new Date(to),
      );
    }

    if (categories) {
      const list = Array.isArray(categories)
        ? categories
        : String(categories).split(',');

      result = result.filter((e) => list.includes(e.category));
    }

    res.status(200).send(result);
  });

  app.get('/expenses/:id', (req, res) => {
    const expense = expenses.find((u) => u.id === Number(req.params.id));

    if (!expense) {
      return res.status(404).send({ message: 'Expense not found' });
    }

    res.status(200).send(expense);
  });

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body;

    if (!userId || !spentAt || !title || !amount === undefined || !category) {
      return res.status(400).send({ message: 'Required fields are missing' });
    }

    const user = users.find((u) => u.id === Number(userId));

    if (!user) {
      return res.status(400).send({ message: 'User not found' });
    }

    const expense = {
      id: nextExpenseId++,
      userId: Number(userId),
      spentAt,
      title,
      amount,
      category,
      note,
    };

    expenses.push(expense);
    res.status(201).send(expense);
  });

  app.patch('/expenses/:id', (req, res) => {
    const expence = expenses.find((u) => u.id === Number(req.params.id));

    if (!expence) {
      return res.status(404).send({ message: 'Expense not found' });
    }

    const { spentAt, title, amount, category, note } = req.body;

    if (spentAt !== undefined) {
      expence.spentAt = spentAt;
    }

    if (title !== undefined) {
      expence.title = title;
    }

    if (amount !== undefined) {
      expence.amount = amount;
    }

    if (category !== undefined) {
      expence.category = category;
    }

    if (note !== undefined) {
      expence.note = note;
    }

    res.status(200).send(expence);
  });

  app.delete('/expenses/:id', (req, res) => {
    const index = expenses.findIndex((u) => u.id === Number(req.params.id));

    if (index === -1) {
      return res.status(404).send({ message: 'Expense not found' });
    }

    expenses.splice(index, 1);
    res.sendStatus(204);
  });

  return app;
}

module.exports = {
  createServer,
};
