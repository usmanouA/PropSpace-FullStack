const User = require('../models/User');

const createUser = async (userData) => {
  const user = new User(userData);
  return user.save();
};

const findByEmail = async (email) => {
  return User.findOne({ email });
};

const findById = async (id) => {
  return User.findById(id);
};

module.exports = {
  createUser,
  findByEmail,
  findById,
};
