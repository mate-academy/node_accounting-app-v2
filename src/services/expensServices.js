const expenses = [];

function reset() {
  expenses.length = 0;
}

function getExpenses(userId, categories, from, to) {
  let result = expenses;

  if (userId !== undefined) {
    const parsedUserId = Number(userId);

    result = result.filter((expense) => expense.userId === parsedUserId);
  }

  /* eslint-disable */
  if (categories !== undefined) {
    const categoryList = Array.isArray(categories) ? categories : [categories];

    result = result.filter((expense) =>
      categoryList.includes(expense.category),
    );
  }
  /* eslint-enable */

  if (from !== undefined) {
    const fromTime = Date.parse(from);

    result = result.filter(
      (expense) => Date.parse(expense.spentAt) >= fromTime,
    );
  }

  if (to !== undefined) {
    const toTime = Date.parse(to);

    result = result.filter((expense) => Date.parse(expense.spentAt) <= toTime);
  }

  return result;
}

function getExpensesById(expenseId) {
  return expenses.find((e) => e.id === expenseId);
}

function createExpens(userId, spentAt, title, amount, category, note) {
  const id =
    expenses.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) +
    1;
  const expens = {
    id,
    userId,
    spentAt,
    title,
    amount,
    category,
    note,
  };

  expenses.push(expens);

  return expens;
}

function updateExpense(expens, name, id, userId) {
  const updatedExpense = {
    ...expens,
    title: name,
    id,
    userId,
  };

  const index = expenses.findIndex((e) => e.id === expens.id);

  if (index !== -1) {
    expenses[index] = updatedExpense;
  }

  return updatedExpense;
}

function deleteExpense(expensId) {
  const index = expenses.findIndex((expense) => expense.id === expensId);

  if (index === -1) {
    return false;
  }

  expenses.splice(index, 1);

  return true;
}

module.exports = {
  expenses,
  reset,
  getExpenses,
  getExpensesById,
  createExpens,
  updateExpense,
  deleteExpense,
};
