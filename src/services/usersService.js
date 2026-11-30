'use strict';

const users = [];
let lastId = 0;

function clearUsers() {
  users.length = 0;

  lastId = 0;
}

function getAll() {
  return users;
}

function createOneUser(userName) {
  const newUser = {
    id: ++lastId,
    name: userName,
  };

  users.push(newUser);

  return newUser;
}

function getOneUser(userId) {
  return users.find((item) => item.id === userId);
}

function removeUser(userId) {
  const indxToRemove = users.findIndex((item) => item.id === userId);

  if (indxToRemove === -1) {
    return;
  }

  users.splice(indxToRemove, 1);
}

function changeUser(userId, userName) {
  const userToChange = users.find((item) => item.id === userId);

  if (!userToChange) {
    return;
  }

  return Object.assign(userToChange, { name: userName });
}

module.exports = {
  getAll,
  createOneUser,
  getOneUser,
  removeUser,
  changeUser,
  clearUsers,
};
