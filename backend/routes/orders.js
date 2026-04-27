const express = require('express');
const router  = express.Router();
const { orders, products, newId } = require('../data');
const { protect, adminOnly } = require('../middleware/auth');

// POST place order
router.post('/', protect, (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice } = req.body;
  if (!orderItems?.length) return res.status(400).json({ success: false, message: 'No items in order.' });

  // Check stock
  for (const item of orderItems) {
    const product = products.find(p => p._id === item.product || p._id === item.productId);
    if (!product) return res.status(404).json({ success: false, message: `Product not found: ${item.name}` });
    if (product.stock < item.quantity) return res.status(400).json({ success: false, message: `Not enough stock for ${product.name}. Only ${product.stock} left.` });
  }

  // Deduct stock
  for (const item of orderItems) {
    const product = products.find(p => p._id === (item.product || item.productId));
    if (product) product.stock -= item.quantity;
  }

  const order = {
    _id: newId('o'),
    userId: req.user._id,
    userName: req.user.name,
    userEmail: req.user.email,
    orderItems: orderItems.map(i => ({
      productId: i.product || i.productId,
      name: i.name, image: i.image,
      price: i.price, quantity: i.quantity
    })),
    shippingAddress,
    paymentMethod,
    itemsPrice: +itemsPrice,
    shippingPrice: +shippingPrice,
    taxPrice: +taxPrice,
    totalPrice: +totalPrice,
    status: 'Pending',
    isPaid: false,
    isDelivered: false,
    trackingNumber: '',
    createdAt: new Date()
  };
  orders.unshift(order);
  res.status(201).json({ success: true, order });
});

// GET my orders
router.get('/my', protect, (req, res) => {
  const myOrders = orders.filter(o => o.userId === req.user._id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ success: true, orders: myOrders });
});

// GET single order
router.get('/:id', protect, (req, res) => {
  const order = orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
  if (order.userId !== req.user._id && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Access denied.' });
  }
  res.json({ success: true, order });
});

// PUT pay order
router.put('/:id/pay', protect, (req, res) => {
  const order = orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
  order.isPaid = true;
  order.paidAt = new Date();
  order.status = 'Confirmed';
  order.paymentResult = req.body;
  res.json({ success: true, order });
});

// GET all orders (admin)
router.get('/', protect, adminOnly, (req, res) => {
  const { status } = req.query;
  let list = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (status) list = list.filter(o => o.status === status);
  res.json({ success: true, orders: list, total: list.length });
});

// PUT update order status (admin)
router.put('/:id/status', protect, adminOnly, (req, res) => {
  const order = orders.find(o => o._id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
  const { status, trackingNumber } = req.body;
  order.status = status;
  if (status === 'Delivered') { order.isDelivered = true; order.deliveredAt = new Date(); }
  if (trackingNumber) order.trackingNumber = trackingNumber;
  res.json({ success: true, order });
});

module.exports = router;
