'use strict';

let expenses = [];

function getAll({ userId, categories, from, to } = {}) {
  let result = [...expenses];

  if (userId !== undefined && userId !== '') {
    result = result.filter((expense) => expense.userId === Number(userId));
  }

  if (categories !== undefined && categories !== '') {
    const list = Array.isArray(categories) ? categories : [categories];

    result = result.filter((expense) => list.includes(expense.category));
  }

  if (from) {
    result = result.filter((expense) => expense.spentAt >= from);
  }

  if (to) {
    result = result.filter((expense) => expense.spentAt <= to);
  }

  return result;
}

function getById(id) {
  return expenses.find((expense) => expense.id === id) || null;
}

function create({ userId, spentAt, title, amount, category, note }) {
  const maxId = expenses.length ? Math.max(...expenses.map((e) => e.id)) : 0;

  const expense = {
    id: maxId + 1,
    userId,
    spentAt,
    title,
    amount,
    category,
    note: note || '',
  };

  expenses.push(expense);

  return expense;
}

function remove(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
}

function update(id, data) {
  const expense = getById(id);

  Object.assign(expense, data);

  return expense;
}

function reset() {
  expenses = [];
}

module.exports = {
  getAll,
  getById,
  create,
  remove,
  update,
  reset,
};


// alterado nome
