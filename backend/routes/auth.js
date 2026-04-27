const express  = require('express');
const bcrypt   = require('bcryptjs');
const router   = express.Router();
const { users, newId } = require('../data');
const { protect, generateToken } = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone = '' } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    if (users.find(u => u.email === email)) return res.status(400).json({ success: false, message: 'Email already registered.' });
    const hashed = await bcrypt.hash(password, 10);
    const user = { _id: newId('u'), name, email, password: hashed, phone, role: 'user', isActive: true, wishlist: [], address: {}, createdAt: new Date() };
    users.push(user);
    const { password: _, ...safe } = user;
    res.status(201).json({ success: true, token: generateToken(user._id), user: safe });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password required.' });
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    const { password: _, ...safe } = user;
    res.json({ success: true, token: generateToken(user._id), user: safe });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Admin login
router.post('/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.role === 'admin');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }
    const { password: _, ...safe } = user;
    res.json({ success: true, token: generateToken(user._id), user: safe });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// Get profile
router.get('/me', protect, (req, res) => {
  const { password: _, ...safe } = req.user;
  res.json({ success: true, user: safe });
});

// Update profile
router.put('/me', protect, (req, res) => {
  const { name, phone, address } = req.body;
  const user = users.find(u => u._id === req.user._id);
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (address) user.address = address;
  const { password: _, ...safe } = user;
  res.json({ success: true, user: safe });
});

module.exports = router;
