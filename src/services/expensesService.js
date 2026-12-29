function getAllExpenses(expenses) {
  return expenses;
}

function getExpenseById(expenses, id) {
  return expenses.find((expense) => expense.id === Number(id));
}

function getExpenseByUserId(expenses, userId) {
  return expenses.filter((expense) => expense.userId === Number(userId));
}

function postNewExpense(expenses, expenseData) {
  const newExpense = {
    id: Date.now(),
    ...expenseData,
  };

  expenses.push(newExpense);

  return newExpense;
}

function deleteExpense(expenses, id) {
  const index = expenses.findIndex((expense) => expense.id === Number(id));

  if (index === -1) {
    return null;
  }

  return expenses.splice(index, 1)[0];
}

function updateExpense(expenses, id, newExpenseData) {
  const expense = expenses.find((exp) => exp.id === Number(id));

  if (!expense) {
    return null;
  }

  Object.assign(expense, newExpenseData);

  return expense;
}

module.exports = {
  getAllExpenses,
  getExpenseByUserId,
  postNewExpense,
  deleteExpense,
  updateExpense,
  getExpenseById,
};
