const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders',   require('./routes/orders'));
app.use('/api/cart',     require('./routes/cart'));
app.use('/api/wishlist', require('./routes/wishlist'));
app.use('/api/reviews',  require('./routes/reviews'));
app.use('/api/admin',    require('./routes/admin'));
app.use('/api/visitors', require('./routes/visitors'));

// ── Health ────────────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: '🚀 Real Regal API running (no DB mode)' }));

// ── Error handler ─────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Server error' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log('');
  console.log('👑 ─────────────────────────────────────────');
  console.log('   REAL REGAL FURNISHING  — Backend API');
  console.log(`   🚀 Running at http://localhost:${PORT}`);
  console.log('   📦 Mode: In-Memory (no database)');
  console.log('   🔑 Admin: admin@realregal.com / Admin@2024');
  console.log('👑 ─────────────────────────────────────────');
  console.log('');
});
