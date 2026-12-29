'use strict';

const express = require('express');
const usersRouter = require('./routes/usersRoute.js');
const expensRouter = require('./routes/expenseRouter.js');
const userServises = require('./services/userServeces.js');
const expensesServises = require('./services/expensServices.js');

function createServer() {
  userServises.resetUser();
  expensesServises.reset();

  const app = express();

  app.use('/users', express.json(), usersRouter);
  app.use('/expenses', express.json(), expensRouter);

  return app;
}

module.exports = {
  createServer,
};
