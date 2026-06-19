const authService = require('../services/authService');

const register = async (req, res) => {
  try {
    const { username, email, password, phone, avatar } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'username, email and password are required' });
    }

    await authService.register({ username, email, password, phone, avatar });
    return res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    if (err.status === 400) return res.status(400).json({ message: err.message });
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const token = await authService.login({ email, password });
    return res.status(200).json({ token });
  } catch (err) {
    if (err.status === 401) return res.status(401).json({ message: err.message });
    console.error(err);
    return res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  register,
  login,
};
