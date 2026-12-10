function getAllUsers(users) {
  return users;
}

function getUsersById(users, id) {
  return users.find((user) => Number(user.id) === Number(id));
}

function postNewUser(users, name) {
  const newUser = {
    id: Date.now(),
    name,
  };

  users.push(newUser);

  return newUser;
}

function deleteUser(users, id) {
  const index = users.findIndex((user) => Number(user.id) === Number(id));

  if (index === -1) {
    return null;
  }

  return users.splice(index, 1)[0];
}

function patchUser(users, id, newName) {
  const user = getUsersById(users, id);

  if (!user) {
    return null;
  }

  user.name = newName;

  return user;
}

module.exports = {
  getAllUsers,
  getUsersById,
  postNewUser,
  deleteUser,
  patchUser,
};
