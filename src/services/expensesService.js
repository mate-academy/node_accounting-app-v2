'use strict';

const { getOneUser } = require('../services/usersService');
const expenses = [];
let expenseId = 0;

function clearExpenses() {
  expenses.length = 0;

  expenseId = 0;
}

function getExpenses(userId, categories, from, to) {
  let filteredExpenses = expenses;

  if (userId !== undefined) {
    filteredExpenses = expenses.filter((item) => item.userId === userId);
  }

  if (categories !== undefined) {
    filteredExpenses = expenses.filter(item => categories.includes(item.category));
  }

  if (from !== undefined) {
    filteredExpenses = expenses.filter((item) => {
      const dateOfExpense = new Date(item.spentAt);

      if (dateOfExpense.getTime() >= from.getTime()) {
        return item;
      }
    });
  }

  if (to !== undefined) {
    filteredExpenses = expenses.filter((item) => {
      const dateOfExpense = new Date(item.spentAt);

      if (dateOfExpense.getTime() <= to.getTime()) {
        return item;
      }
    });
  }

  return filteredExpenses;
}

function createExpense({ userId, spentAt, title, amount, category, note }) {
  if (!getOneUser(userId)) {
    return;
  }

  const newExp = {
    id: ++expenseId,
    userId,
    spentAt,
    title,
    amount,
    category,
    note,
  };

  expenses.push(newExp);

  return newExp;
}

function getOneExpense(expId) {
  return expenses.find((item) => item.id === expId);
}

function removeExpense(expId) {
  const indxToRemove = expenses.findIndex((item) => item.id === expId);

  if (indxToRemove === -1) {
    return;
  }

  expenses.splice(indxToRemove, 1);
}

function updateExpense(expId, newExp) {
  const expenseToChange = expenses.find((item) => item.id === expId);

  if (!expenseToChange) {
    return;
  }

  return Object.assign(expenseToChange, newExp, {
    id: expenseToChange.id,
    userId: expenseToChange.userId,
  });
}

module.exports = {
  getExpenses,
  createExpense,
  getOneExpense,
  removeExpense,
  updateExpense,
  clearExpenses,
};
