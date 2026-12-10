'use strict';

const express = require('express');
<<<<<<< HEAD
const { usersRouter } = require('./routes/users.route');
const { expensesRouter } = require('./routes/expenses.route');
=======
<<<<<<< HEAD

const usersRouter = require('./routes/users');
const expensesRouter = require('./routes/expenses');
const { resetStore } = require('./data/store');
=======
const { usersRouter } = require('./routes/users.route');
const { expensesRouter } = require('./routes/expenses.route');
>>>>>>> 2096396 (add task solution)
>>>>>>> 4b6eaee (add task solution)

function createServer() {
  const app = express();

  app.use(express.json());

<<<<<<< HEAD
=======
<<<<<<< HEAD
  resetStore();

=======
>>>>>>> 2096396 (add task solution)
>>>>>>> 4b6eaee (add task solution)
  app.use('/users', usersRouter);
  app.use('/expenses', expensesRouter);

  return app;
}

module.exports = { createServer };
