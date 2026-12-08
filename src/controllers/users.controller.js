'use strict';

const usersService = require('../services/users.service');

function getAll(req, res) {
  res.send(usersService.getAll());
}

function getOne(req, res) {
  const id = Number(req.params.id);
  const user = usersService.getById(id);

  if (!user) {
    res.sendStatus(404);

    return;
  }

  res.send(user);
}

function add(req, res) {
  const { name } = req.body;

  if (typeof name !== 'string' || !name.trim()) {
    res.sendStatus(400);

    return;
  }

  const user = usersService.create(name);

  res.status(201).send(user);
}

function remove(req, res) {
  const id = Number(req.params.id);

  if (!usersService.getById(id)) {
    res.sendStatus(404);

    return;
  }

  usersService.remove(id);
  res.sendStatus(204);
}

function update(req, res) {
  const id = Number(req.params.id);
  const { name } = req.body;

  if (!usersService.getById(id)) {
    res.sendStatus(404);

    return;
  }

  if (typeof name !== 'string' || !name.trim()) {
    res.sendStatus(400);

    return;
  }

  const user = usersService.update({ id, name });

  res.send(user);
}

module.exports = {
  getAll,
  getOne,
  add,
  remove,
  update,
};
