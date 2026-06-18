const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepo = require('../repositories/userRepository');

function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

async function register(req, res) {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'username, email and password are required' });
  }

  const emailTaken = await userRepo.findByEmail(email);
  if (emailTaken) return res.status(400).json({ message: 'Email already in use' });

  const usernameTaken = await userRepo.findByUsername(username);
  if (usernameTaken) return res.status(400).json({ message: 'Username already taken' });

  const hashed = await bcrypt.hash(password, 12);
  const user = await userRepo.create({ username, email, password: hashed });

  const token = signToken(user._id);
  res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email } });
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }

  const user = await userRepo.findByEmail(email);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken(user._id);
  res.json({ token, user: { id: user._id, username: user.username, email: user.email, avatar: user.avatar } });
}

module.exports = { register, login };
