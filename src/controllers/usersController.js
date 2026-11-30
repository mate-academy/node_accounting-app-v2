'use strict';

const usersServices = require('../services/usersService');

const getAllUsers = (req, res) => {
  const users = usersServices.getAll();

  res.json(users);
};

const createUser = (req, res) => {
  const userName = req.body?.name;

  if (typeof userName !== 'string') {
    res.sendStatus(400);

    return;
  }

  const newUser = usersServices.createOneUser(userName);

  res.status(201).json(newUser);
};

const getUser = (req, res) => {
  const userId = Number(req.params.id);

  if (isNaN(userId)) {
    res.sendStatus(400);

    return;
  }

  const user = usersServices.getOneUser(userId);

  if (!user) {
    res.sendStatus(404);

    return;
  }

  res.json(user);
};

const deleteUser = (req, res) => {
  const userId = Number(req.params.id);
  const user = usersServices.getOneUser(userId);

  if (!user) {
    res.sendStatus(404);

    return;
  }

  usersServices.removeUser(userId);
  res.sendStatus(204);
};

const updateUser = (req, res) => {
  const userId = Number(req.params.id);
  const userName = req.body?.name;

  if (typeof userName !== 'string') {
    res.sendStatus(400);

    return;
  }

  const updated = usersServices.changeUser(userId, userName);

  if (!updated) {
    res.sendStatus(404);

    return;
  }

  res.json(updated);
};

module.exports = {
  getAllUsers,
  createUser,
  getUser,
  deleteUser,
  updateUser,
};
