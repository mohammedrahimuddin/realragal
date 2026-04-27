const express = require('express');
const router  = express.Router();
const { users, products, orders } = require('../data');
const { protect, adminOnly } = require('../middleware/auth');

// Dashboard stats
router.get('/stats', protect, adminOnly, (req, res) => {
  const totalUsers    = users.filter(u => u.role === 'user').length;
  const totalProducts = products.filter(p => p.isActive).length;
  const totalOrders   = orders.length;
  const totalRevenue  = orders.filter(o => o.isPaid).reduce((s, o) => s + o.totalPrice, 0);

  const recentOrders = orders.slice(0, 5).map(o => ({
    ...o, user: { name: o.userName, email: o.userEmail }
  }));

  const lowStockProducts = products.filter(p => p.isActive && p.stock < 5).map(p => ({ _id: p._id, name: p.name, stock: p.stock, category: p.category }));

  const catMap = {};
  orders.forEach(o => o.orderItems?.forEach(item => {
    const p = products.find(x => x._id === item.productId);
    const cat = p?.category || 'Other';
    catMap[cat] = (catMap[cat] || 0) + item.quantity;
  }));
  const salesByCategory = Object.entries(catMap).map(([_id, count]) => ({ _id, count, total: count * 10000 }));

  res.json({ success: true, stats: { totalUsers, totalProducts, totalOrders, totalRevenue, recentOrders, lowStockProducts, salesByCategory } });
});

// All users
router.get('/users', protect, adminOnly, (req, res) => {
  const { search } = req.query;
  let list = users.filter(u => u.role === 'user');
  if (search) { const q = search.toLowerCase(); list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)); }
  const safe = list.map(({ password: _, ...u }) => u);
  res.json({ success: true, users: safe, total: safe.length });
});

// Block/unblock user
router.put('/users/:id/toggle', protect, adminOnly, (req, res) => {
  const user = users.find(u => u._id === req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
  user.isActive = !user.isActive;
  const { password: _, ...safe } = user;
  res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'blocked'}.`, user: safe });
});

module.exports = router;
