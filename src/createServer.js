'use strict';

const express = require('express');

const EDITABLE_FIELDS = ['spentAt', 'title', 'amount', 'category', 'note'];

function createServer() {
  const app = express();
  const users = [];
  const expenses = [];
  let nextUserId = 1;
  let nextExpenseId = 1;

  app.use(express.json());

  app.post('/users', (req, res) => {
    const { name } = req.body;

    if (!name) {
      res.status(400);
      res.json({ message: 'Name is required' });

      return;
    }

    const user = { id: nextUserId, name };

    nextUserId++;
    users.push(user);

    res.status(201);
    res.json(user);
  });

  app.get('/users', (req, res) => {
    res.json(users);
  });

  app.get('/users/:id', (req, res) => {
    const userId = Number(req.params.id);
    const user = users.find((person) => person.id === userId);

    if (!user) {
      res.status(404);
      res.json({ message: 'User not found' });

      return;
    }

    res.json(user);
  });

  app.patch('/users/:id', (req, res) => {
    const userId = Number(req.params.id);
    const user = users.find((person) => person.id === userId);

    if (!user) {
      res.status(404);
      res.json({ message: 'User not found' });

      return;
    }

    const { name } = req.body;

    if (!name) {
      res.status(400);
      res.json({ message: 'Name is required' });

      return;
    }

    user.name = name;
    res.json(user);
  });

  app.delete('/users/:id', (req, res) => {
    const userId = Number(req.params.id);
    const userIndex = users.findIndex((user) => user.id === userId);

    if (userIndex === -1) {
      res.status(404);
      res.json({ message: 'User not found' });

      return;
    }

    users.splice(userIndex, 1);
    res.sendStatus(204);
  });

  app.post('/expenses', (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body;

    if (!userId || !spentAt || !title || amount === undefined || !category) {
      res.status(400);
      res.json({ message: 'Missing required fields' });

      return;
    }

    const userExists = users.some((user) => user.id === userId);

    if (!userExists) {
      res.status(400);
      res.json({ message: 'User not found' });

      return;
    }

    const expense = {
      id: nextExpenseId,
      userId,
      spentAt,
      title,
      amount,
      category,
      note,
    };

    nextExpenseId++;
    expenses.push(expense);
    res.status(201);
    res.json(expense);
  });

  app.get('/expenses', (req, res) => {
    const { userId, categories, from, to } = req.query;
    let filteredExpenses = expenses;

    if (userId) {
      filteredExpenses = filteredExpenses.filter(
        (expense) => expense.userId === Number(userId),
      );
    }

    if (categories) {
      const categoryList = Array.isArray(categories)
        ? categories
        : [categories];

      filteredExpenses = filteredExpenses.filter((expense) => {
        return categoryList.includes(expense.category);
      });
    }

    if (from) {
      const fromDate = new Date(from);

      filteredExpenses = filteredExpenses.filter(
        (expense) => new Date(expense.spentAt) >= fromDate,
      );
    }

    if (to) {
      const toDate = new Date(to);

      filteredExpenses = filteredExpenses.filter(
        (expense) => new Date(expense.spentAt) <= toDate,
      );
    }

    res.json(filteredExpenses);
  });

  app.get('/expenses/:id', (req, res) => {
    const expenseId = Number(req.params.id);
    const expense = expenses.find((exp) => exp.id === expenseId);

    if (!expense) {
      res.status(404);
      res.json({ message: 'Expense not found' });

      return;
    }

    res.json(expense);
  });

  app.delete('/expenses/:id', (req, res) => {
    const expenseId = Number(req.params.id);
    const expenseIndex = expenses.findIndex(
      (expense) => expense.id === expenseId,
    );

    if (expenseIndex === -1) {
      res.status(404);
      res.json({ message: 'Expense not found' });

      return;
    }

    expenses.splice(expenseIndex, 1);
    res.sendStatus(204);
  });

  app.patch('/expenses/:id', (req, res) => {
    const expenseId = Number(req.params.id);
    const expense = expenses.find((exp) => exp.id === expenseId);

    if (!expense) {
      res.status(404);
      res.json({ message: 'Expense not found' });

      return;
    }

    EDITABLE_FIELDS.forEach((field) => {
      if (req.body[field] !== undefined) {
        expense[field] = req.body[field];
      }
    });

    res.json(expense);
  });

  return app;
}

module.exports = {
  createServer,
};
