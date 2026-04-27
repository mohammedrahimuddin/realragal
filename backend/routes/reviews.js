const express = require('express');
const router  = express.Router();
const { products, newId } = require('../data');
const { protect } = require('../middleware/auth');

router.post('/:productId', protect, (req, res) => {
  const { rating, comment } = req.body;
  const product = products.find(p => p._id === req.params.productId);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  const already = product.reviews.find(r => r.userId === req.user._id);
  if (already) return res.status(400).json({ success: false, message: 'You already reviewed this product.' });
  const review = { _id: newId('r'), userId: req.user._id, name: req.user.name, rating: +rating, comment, createdAt: new Date() };
  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  product.ratings = product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length;
  res.status(201).json({ success: true, message: 'Review added.' });
});

router.delete('/:productId/:reviewId', protect, (req, res) => {
  const product = products.find(p => p._id === req.params.productId);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  const review = product.reviews.find(r => r._id === req.params.reviewId);
  if (!review) return res.status(404).json({ success: false, message: 'Review not found.' });
  if (review.userId !== req.user._id && req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Access denied.' });
  product.reviews = product.reviews.filter(r => r._id !== req.params.reviewId);
  product.numReviews = product.reviews.length;
  product.ratings = product.reviews.length ? product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length : 0;
  res.json({ success: true, message: 'Review removed.' });
});

module.exports = router;
