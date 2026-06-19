const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');

const getProfile = async (userId) => {
  const user = await userRepository.findById(userId);
  if (!user) return null;
  return {
    username: user.username,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
  };
};

const updateProfile = async (userId, updates) => {
  const user = await userRepository.findById(userId);
  if (!user) return null;

  const allowed = ['username', 'phone', 'avatar'];
  allowed.forEach((field) => {
    if (updates[field] !== undefined) {
      user[field] = updates[field];
    }
  });

  await user.save();

  return {
    username: user.username,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
  };
};

const changePassword = async (userId, oldPassword, newPassword) => {
  const user = await userRepository.findById(userId);
  if (!user) {
    const err = new Error('User not found');
    err.status = 400;
    throw err;
  }

  const isMatch = await bcrypt.compare(oldPassword, user.password);
  if (!isMatch) {
    const err = new Error('Invalid old password');
    err.status = 401;
    throw err;
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);
  await user.save();
};

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
};
