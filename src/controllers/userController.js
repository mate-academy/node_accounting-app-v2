const userServices = require('../services/userServeces');

const get = (req, res) => {
  res.status(200).json(userServices.getUsers());
};

const getById = (req, res) => {
  const userId = Number(req.params.id);

  if (!userId) {
    res.sendStatus(400);

    return;
  }

  const user = userServices.getUserById(userId);

  if (!user) {
    res.sendStatus(404);

    return;
  }

  return res.status(200).json(user);
};

const createUser = (req, res) => {
  const { body } = req;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.sendStatus(400);

    return;
  }

  const { name } = body;

  if (!name || typeof name !== 'string' || !name.trim()) {
    res.sendStatus(400);

    return;
  }

  const user = userServices.createUser(name);

  res.status(201).json(user);
};

const updateUser = (req, res) => {
  const userId = Number(req.params.id);

  if (!userId) {
    res.sendStatus(400);

    return;
  }

  const { body } = req;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.sendStatus(400);

    return;
  }

  const { name } = body;

  const user = userServices.getUserById(userId);

  if (!user) {
    res.sendStatus(404);

    return;
  }
  userServices.updateUser(user, name);

  return res.status(200).json(user);
};

const deleteUser = (req, res) => {
  const userId = Number(req.params.id);

  if (!Number.isInteger(userId) || userId <= 0) {
    res.sendStatus(400);

    return;
  }

  const deletedUser = userServices.deleteUser(userId);

  if (!deletedUser) {
    res.sendStatus(404);

    return;
  }

  return res.sendStatus(204);
};

module.exports = {
  get,
  getById,
  createUser,
  updateUser,
  deleteUser,
};
