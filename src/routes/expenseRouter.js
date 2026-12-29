const express = require('express');
const router = express.Router();
const expensController = require('../controllers/expensController.js');

router.get('/', expensController.get);

router.get('/:id', expensController.getById);

router.post('/', expensController.createExpens);

router.patch('/:id', expensController.updateExpense);

router.delete('/:id', expensController.deleteExpens);

module.exports = router;
