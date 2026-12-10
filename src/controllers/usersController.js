const {
  getAllUsers,
  getUsersById,
  postNewUser,
  deleteUser,
  patchUser,
} = require('../services/usersService.js');

function getUsers(req, res) {
  const users = req.app.locals.users;

  res.status(200).json(getAllUsers(users));
}

function getUser(req, res) {
  const users = req.app.locals.users;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: 'Id is required',
    });
  }

  const user = getUsersById(users, Number(id));

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.status(200).json(user);
}

function addNewUser(req, res) {
  const users = req.app.locals.users;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      message: 'Name is required',
    });
  }

  const newUser = postNewUser(users, String(name));

  if (!newUser) {
    return res.status(500).json({ message: 'Server error' });
  }

  return res.status(201).json(newUser);
}

function deleteUserController(req, res) {
  const users = req.app.locals.users;
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({
      message: 'Id is required',
    });
  }

  const userToDelete = deleteUser(users, Number(id));

  if (!userToDelete) {
    return res.status(404).json({
      message: 'User not found',
    });
  }

  res.status(204).send();
}

function patchUserController(req, res) {
  const users = req.app.locals.users;
  const { id } = req.params;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      message: 'New name is required',
    });
  }

  const updatedUser = patchUser(users, Number(id), name);

  if (!updatedUser) {
    return res.status(404).json({
      message: 'User not found',
    });
  }

  return res.status(200).json(updatedUser);
}

module.exports = {
  getUsers,
  getUser,
  addNewUser,
  deleteUserController,
  patchUserController,
};
