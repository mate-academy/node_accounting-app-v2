'use strict';

let users = [];

function getAll() {
  return users;
}

function getById(id) {
  return users.find((user) => user.id === id) || null;
}

function create(name) {
  const maxId = users.length ? Math.max(...users.map((u) => u.id)) : 0;

  const user = {
    id: maxId + 1,
    name,
  };

  users.push(user);

  return user;
}

function remove(id) {
  users = users.filter((user) => user.id !== id);
}

function update({ id, name }) {
  const user = getById(id);

  Object.assign(user, { name });

  return user;
}

function reset() {
  users = [];
}

module.exports = {
  getAll,
  getById,
  create,
  remove,
  update,
  reset,
};
