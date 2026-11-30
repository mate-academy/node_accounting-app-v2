'use strict';

const express = require('express');
const usersRoute = require('./routes/usersRoute');
const expensesRoute = require('./routes/expensesRoute');
const { clearExpenses } = require('./services/expensesService');
const { clearUsers } = require('./services/usersService');

function createServer() {
  clearUsers();
  clearExpenses();

  const app = express();

  app.use(express.json());
  app.use('/users', usersRoute);
  app.use('/expenses', expensesRoute);

  return app;
}

module.exports = {
  createServer,
};
