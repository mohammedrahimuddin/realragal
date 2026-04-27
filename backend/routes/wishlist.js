const express = require('express');
const router  = express.Router();
const { users, products } = require('../data');
const { protect } = require('../middleware/auth');

router.get('/', protect, (req, res) => {
  const user = users.find(u => u._id === req.user._id);
  const wishlist = (user.wishlist || []).map(id => products.find(p => p._id === id)).filter(Boolean);
  res.json({ success: true, wishlist });
});

router.post('/toggle/:productId', protect, (req, res) => {
  const user = users.find(u => u._id === req.user._id);
  if (!user.wishlist) user.wishlist = [];
  const pid = req.params.productId;
  const inWishlist = user.wishlist.includes(pid);
  if (inWishlist) user.wishlist = user.wishlist.filter(id => id !== pid);
  else user.wishlist.push(pid);
  res.json({ success: true, added: !inWishlist, wishlist: user.wishlist });
});

module.exports = router;
