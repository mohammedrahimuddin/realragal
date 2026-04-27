// ── cart.js ───────────────────────────────────────────────────────────────────
const express = require('express');
const router  = express.Router();
const { carts, products } = require('../data');
const { protect } = require('../middleware/auth');

const getCart = (uid) => { if (!carts[uid]) carts[uid] = []; return carts[uid]; };

router.get('/', protect, (req, res) => {
  const items = getCart(req.user._id).map(i => {
    const p = products.find(x => x._id === i.productId);
    return { ...i, product: p ? { _id: p._id, name: p.name, images: p.images, stock: p.stock } : null };
  }).filter(i => i.product);
  res.json({ success: true, cart: { items } });
});

router.post('/add', protect, (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p._id === productId);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  if (product.stock < quantity) return res.status(400).json({ success: false, message: `Only ${product.stock} in stock.` });
  const cart = getCart(req.user._id);
  const existing = cart.find(i => i.productId === productId);
  if (existing) existing.quantity += +quantity;
  else cart.push({ productId, quantity: +quantity, price: product.price });
  const items = cart.map(i => { const p = products.find(x => x._id === i.productId); return { ...i, product: p ? { _id: p._id, name: p.name, images: p.images, stock: p.stock } : null }; });
  res.json({ success: true, cart: { items } });
});

router.put('/update', protect, (req, res) => {
  const { productId, quantity } = req.body;
  const cart = getCart(req.user._id);
  if (+quantity <= 0) { carts[req.user._id] = cart.filter(i => i.productId !== productId); }
  else { const item = cart.find(i => i.productId === productId); if (item) item.quantity = +quantity; }
  const items = getCart(req.user._id).map(i => { const p = products.find(x => x._id === i.productId); return { ...i, product: p ? { _id: p._id, name: p.name, images: p.images, stock: p.stock } : null }; });
  res.json({ success: true, cart: { items } });
});

router.delete('/remove/:productId', protect, (req, res) => {
  carts[req.user._id] = getCart(req.user._id).filter(i => i.productId !== req.params.productId);
  res.json({ success: true, message: 'Item removed.' });
});

router.delete('/clear', protect, (req, res) => {
  carts[req.user._id] = [];
  res.json({ success: true, message: 'Cart cleared.' });
});

module.exports = router;
