const users = [];

function resetUser() {
  users.length = 0;
}

function getUsers() {
  return users;
}

function getUserById(userId) {
  return users.find((u) => u.id === userId);
}

function createUser(name) {
  const id =
    users.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

  const user = {
    name,
    id,
  };

  users.push(user);

  return user;
}

function updateUser(user, name) {
  const updatedUser = Object.assign(user, { name: name.trim() });

  return updatedUser;
}

function deleteUser(userId) {
  const index = users.findIndex((u) => u.id === userId);

  if (index === -1) {
    return;
  }

  return users.splice(index, 1);
}

module.exports = {
  users,
  resetUser,
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
