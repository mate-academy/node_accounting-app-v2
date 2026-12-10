const express = require('express');
const {
  getExpensesController,
  getExpenseByUserIdController,
  addNewExpenseController,
  deleteExpenseController,
  updateExpenseController,
  getExpenseController,
} = require('../controllers/expansesController.js');

const expansesRouter = express.Router();

expansesRouter.get('/', getExpensesController);
expansesRouter.get('/:id', getExpenseController);
expansesRouter.get('/:id', getExpenseByUserIdController);
expansesRouter.post('/', addNewExpenseController);
expansesRouter.delete('/:id', deleteExpenseController);
expansesRouter.patch('/:id', updateExpenseController);

module.exports = expansesRouter;
