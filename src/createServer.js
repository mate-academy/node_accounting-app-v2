'use strict';

const express = require('express');
const cors = require('cors');

function createServer() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  const users = [];
  const expenses = [];
  let nextUserId = 1;
  let nextExpenseId = 1;

  function findUserById(id) {
    return users.find((u) => u.id === parseInt(id)) || null;
  }

  function findExpenseById(id) {
    return expenses.find((e) => e.id === parseInt(id)) || null;
  }

  app.get('/users', async (req, res) => {
    res.status(200).json(users);
  });

  app.post('/users', async (req, res) => {
    const { name } = req.body;

    if (!name) {
      return res.status(400).send({ message: 'Bad Request' });
    }

    const newUser = { id: nextUserId++, name };

    users.push(newUser);
    res.status(201).json(newUser);
  });

  app.get('/users/:id', async (req, res) => {
    const user = findUserById(req.params.id);

    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }
    res.status(200).json(user);
  });

  app.delete('/users/:id', async (req, res) => {
    const { id } = req.params;

    const user = findUserById(id);

    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }

    const newUsers = users.filter((u) => u.id !== parseInt(id));

    users.length = 0;

    users.push(...newUsers);
    res.sendStatus(204);
  });

  app.patch('/users/:id', async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    const user = findUserById(id);

    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }

    if (!name) {
      return res.status(400).send({ message: 'Bad Request' });
    }

    user.name = name;
    res.status(200).json(user);
  });

  app.get('/expenses', async (req, res) => {
    let result = [...expenses];
    const { userId, from, to, categories } = req.query;

    if (userId) {
      result = result.filter((e) => e.userId === parseInt(userId));
    }

    if (from) {
      const fromDate = new Date(from);

      result = result.filter((e) => new Date(e.spentAt) >= fromDate);
    }

    if (to) {
      const toDate = new Date(to);

      result = result.filter((e) => new Date(e.spentAt) <= toDate);
    }

    if (categories) {
      const categoryList = categories.split(',');

      result = result.filter((e) => categoryList.includes(e.category));
    }

    res.status(200).json(result);
  });

  app.post('/expenses', async (req, res) => {
    const { userId, spentAt, title, amount, category, note } = req.body;

    if (userId === undefined || !spentAt || !amount || !title) {
      return res.status(400).send({
        message: 'User ID, spent date, amount, and title are required',
      });
    }

    const user = findUserById(userId);

    if (!user) {
      return res.status(400).send({ message: 'User not found' });
    }

    const newExpense = {
      id: nextExpenseId++,
      userId: parseInt(userId),
      spentAt,
      title,
      amount,
      category,
      note,
    };

    expenses.push(newExpense);
    res.status(201).json(newExpense);
  });

  app.delete('/expenses/:id', async (req, res) => {
    const { id } = req.params;

    const expense = findExpenseById(id);

    if (!expense) {
      return res.status(404).send({ message: 'Expense not found' });
    }

    const newExpenses = expenses.filter((e) => e.id !== parseInt(id));

    expenses.length = 0;

    expenses.push(...newExpenses);
    res.sendStatus(204);
  });

  app.get('/expenses/:id', async (req, res) => {
    const expense = findExpenseById(req.params.id);

    if (!expense) {
      return res.status(404).send({ message: 'Expense not found' });
    }
    res.status(200).send(expense);
  });

  app.patch('/expenses/:id', async (req, res) => {
    const { id } = req.params;
    const { spentAt, title, amount, category, note } = req.body;

    const expense = findExpenseById(id);

    if (!expense) {
      return res.status(404).send({ message: 'Expense not found' });
    }

    expense.spentAt = spentAt || expense.spentAt;
    expense.title = title || expense.title;
    expense.amount = amount || expense.amount;
    expense.category = category || expense.category;
    expense.note = note || expense.note;

    res.status(200).json(expense);
  });

  return app;
}

module.exports = {
  createServer,
};
