const userService = require('../services/userService');

const getProfile = async (req, res) => {
  try {
    const profile = await userService.getProfile(req.user._id);
    if (!profile) return res.status(400).json({ message: 'User not found' });
    return res.status(200).json(profile);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.username && payload.phone === undefined && payload.avatar === undefined) {
      return res.status(400).json({ message: 'No update fields provided' });
    }

    const updated = await userService.updateProfile(req.user._id, payload);
    if (!updated) return res.status(400).json({ message: 'User not found' });
    return res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: 'oldPassword and newPassword are required' });
    }

    await userService.changePassword(req.user._id, oldPassword, newPassword);
    return res.status(200).json({ message: 'Password updated successfully' });
  } catch (err) {
    if (err.status === 401) return res.status(401).json({ message: err.message });
    if (err.status === 400) return res.status(400).json({ message: err.message });
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
};
