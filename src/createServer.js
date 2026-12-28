'use strict';

const express = require('express');

function createServer() {
  const app = express();
  let id = 0;
  let expensesId = 0;
  const users = [];
  const expenses = [];

  app.use(express.json());

  app.get('/users', (req, res) => {
    res.json(users);
  });

  app.post('/users', (req, res) => {
    const { name } = req.body;

    if (!name) {
      res.sendStatus(400);

      return;
    }

    id += 1;

    const newUser = {
      id,
      name,
    };

    users.push(newUser);

    res.status(201).json(newUser);
  });

  app.get('/users/:id', (req, res) => {
    const userId = req.params.id;

    const found = users.find((user) => user.id === Number(userId));

    if (!found) {
      res.sendStatus(404);

      return;
    }

    res.json(found);
  });

  app.delete('/users/:id', (req, res) => {
    const userId = req.params.id;

    const finding = users.findIndex((user) => user.id === Number(userId));

    if (finding === -1) {
      res.sendStatus(404);

      return;
    }

    users.splice(finding, 1);
    res.sendStatus(204);
  });

  app.patch('/users/:id', (req, res) => {
    const userId = req.params.id;
    const { name } = req.body;

    const found = users.find((user) => user.id === Number(userId));

    if (!found) {
      res.sendStatus(404);

      return;
    }

    if (!name) {
      res.sendStatus(400);

      return;
    }

    found.name = name;

    res.json(found);
  });
  // Use express to create a server
  // Add a routes to the server
  // Return the server (express app)

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body;

    const found = users.find((user) => user.id === userId);

    if (!found) {
      res.sendStatus(400);

      return;
    }

    if (!spentAt || !title || amount === undefined || !category) {
      res.sendStatus(400);

      return;
    }

    expensesId += 1;

    const newExpense = {
      id: expensesId,
      userId,
      spentAt,
      title,
      amount,
      category,
      note,
    };

    expenses.push(newExpense);
    res.status(201).json(newExpense);
  });

  app.get('/expenses/:id', (req, res) => {
    const espenseId = req.params.id;

    const found = expenses.find((exp) => exp.id === Number(espenseId));

    if (!found) {
      res.sendStatus(404);

      return;
    }

    res.json(found);
  });

  app.delete('/expenses/:id', (req, res) => {
    const expenseId = req.params.id;

    const finding = expenses.findIndex((exp) => exp.id === Number(expenseId));

    if (finding === -1) {
      res.sendStatus(404);

      return;
    }

    expenses.splice(finding, 1);
    res.sendStatus(204);
  });

  app.patch('/expenses/:id', (req, res) => {
    const epsenseId = req.params.id;

    const found = expenses.find((exp) => exp.id === Number(epsenseId));

    if (!found) {
      res.sendStatus(404);

      return;
    }

    const { userId } = req.body;

    if (userId !== undefined) {
      const user = users.find((use) => use.id === userId);

      if (!user) {
        res.sendStatus(400);

        return;
      }
    }

    Object.assign(found, req.body);

    res.json(found);
  });

  app.get('/expenses', (req, res) => {
    const { userId, categories, from, to } = req.query;
    let result = expenses;

    if (userId) {
      result = result.filter((exp) => exp.userId === Number(userId));
    }

    if (categories) {
      result = result.filter((item) => item.category === categories);
    }

    if (from) {
      result = result.filter((exp) => new Date(exp.spentAt) >= new Date(from));
    }

    if (to) {
      result = result.filter((exp) => new Date(exp.spentAt) <= new Date(to));
    }

    res.json(result);
  });

  return app;
}

module.exports = {
  createServer,
};
