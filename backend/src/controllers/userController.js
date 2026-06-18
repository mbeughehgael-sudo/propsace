const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/userRepository');

async function getProfile(req, res) {
  const user = await userRepo.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

async function updateProfile(req, res) {
  const { username, phone, avatar } = req.body;
  const updated = await userRepo.updateById(req.user.id, { username, phone, avatar });
  res.json(updated);
}

async function changePassword(req, res) {
  const { oldPassword, newPassword } = req.body;
  if (!oldPassword || !newPassword) {
    return res.status(400).json({ message: 'oldPassword and newPassword are required' });
  }

  const user = await userRepo.findByIdWithPassword(req.user.id);
  const match = await bcrypt.compare(oldPassword, user.password);
  if (!match) return res.status(400).json({ message: 'Old password is incorrect' });

  const hashed = await bcrypt.hash(newPassword, 12);
  await userRepo.updateById(req.user.id, { password: hashed });
  res.json({ message: 'Password updated successfully' });
}

module.exports = { getProfile, updateProfile, changePassword };
