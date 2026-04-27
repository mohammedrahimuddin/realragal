const express = require('express');
const router  = express.Router();
const { products, newId } = require('../data');
const { protect, adminOnly } = require('../middleware/auth');

// GET all products with filters
router.get('/', (req, res) => {
  const { category, minPrice, maxPrice, sort, search, featured, page = 1, limit = 12 } = req.query;
  let list = products.filter(p => p.isActive);

  if (category && category !== 'All') list = list.filter(p => p.category === category);
  if (minPrice) list = list.filter(p => p.price >= +minPrice);
  if (maxPrice) list = list.filter(p => p.price <= +maxPrice);
  if (featured === 'true') list = list.filter(p => p.featured);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  const sortMap = {
    'price-asc':  (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'rating':     (a, b) => b.ratings - a.ratings,
    'newest':     (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    'popular':    (a, b) => b.numReviews - a.numReviews,
  };
  if (sortMap[sort]) list.sort(sortMap[sort]);

  const total = list.length;
  const start = (page - 1) * limit;
  const paginated = list.slice(start, start + +limit);

  res.json({ success: true, products: paginated, total, page: +page, pages: Math.ceil(total / limit) });
});

// GET single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id && p.isActive);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  res.json({ success: true, product });
});

// POST create (admin)
router.post('/', protect, adminOnly, (req, res) => {
  const { name, category, price, originalPrice, description, images, stock, featured, specifications } = req.body;
  if (!name || !category || !price) return res.status(400).json({ success: false, message: 'Name, category and price required.' });
  const product = {
    _id: newId('p'), name, category,
    price: +price, originalPrice: +(originalPrice || 0),
    description: description || '',
    images: Array.isArray(images) ? images : (images ? [images] : []),
    stock: +(stock || 0), featured: !!featured,
    specifications: specifications || {},
    ratings: 0, numReviews: 0, reviews: [],
    isActive: true, createdAt: new Date()
  };
  products.push(product);
  res.status(201).json({ success: true, product });
});

// PUT update (admin)
router.put('/:id', protect, adminOnly, (req, res) => {
  const idx = products.findIndex(p => p._id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Product not found.' });
  const { name, category, price, originalPrice, description, images, stock, featured, specifications } = req.body;
  if (name)  products[idx].name  = name;
  if (category) products[idx].category = category;
  if (price !== undefined) products[idx].price = +price;
  if (originalPrice !== undefined) products[idx].originalPrice = +originalPrice;
  if (description) products[idx].description = description;
  if (images) products[idx].images = Array.isArray(images) ? images : [images];
  if (stock !== undefined) products[idx].stock = +stock;
  if (featured !== undefined) products[idx].featured = !!featured;
  if (specifications) products[idx].specifications = specifications;
  res.json({ success: true, product: products[idx] });
});

// PATCH stock only (admin)
router.patch('/:id/stock', protect, adminOnly, (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  product.stock = +req.body.stock;
  res.json({ success: true, product });
});

// DELETE (soft) - admin
router.delete('/:id', protect, adminOnly, (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
  product.isActive = false;
  res.json({ success: true, message: 'Product removed.' });
});

module.exports = router;
