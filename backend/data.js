// ─── In-Memory Data Store (no database needed) ───────────────────────────────
const bcrypt = require('bcryptjs');

// ── Products ──────────────────────────────────────────────────────────────────
const products = [
  {
    _id: 'p1', name: 'Empress Velvet Sofa', category: 'Sofa Sets',
    price: 84999, originalPrice: 109999,
    description: 'Sink into luxury with our Empress Velvet Sofa. Crafted with hand-stitched velvet upholstery and solid teak wood legs, this sofa redefines modern elegance.',
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'],
    stock: 12, featured: true, ratings: 4.8, numReviews: 124,
    specifications: { Material: 'Premium Velvet + Teak', Dimensions: '220cm x 90cm x 85cm', Weight: '65 kg', Colors: 'Royal Beige, Champagne Gold', Warranty: '5 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-10')
  },
  {
    _id: 'p2', name: 'Celestial King Bed', category: 'Beds',
    price: 124999, originalPrice: 159999,
    description: 'The Celestial King Bed is a masterpiece of artisanal craftsmanship, featuring an upholstered headboard with gold-tipped accents and solid rosewood frame.',
    images: ['https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=80'],
    stock: 5, featured: true, ratings: 4.9, numReviews: 87,
    specifications: { Material: 'Rosewood + Fabric', Dimensions: '200cm x 210cm x 140cm', Weight: '95 kg', Colors: 'Walnut Brown, Ivory', Warranty: '7 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-12')
  },
  {
    _id: 'p3', name: 'Opulent Roman Blind', category: 'Blinds',
    price: 18999, originalPrice: 24999,
    description: 'Transform your windows with our Opulent Roman Blinds. Hand-woven with premium linen and custom brass fittings for an unrivalled finish.',
    images: ['https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=600&q=80'],
    stock: 34, featured: false, ratings: 4.6, numReviews: 203,
    specifications: { Material: 'Premium Linen', Dimensions: 'Custom Sizes', Weight: '2.5 kg per panel', Colors: 'Beige, Ivory, Taupe', Warranty: '2 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-15')
  },
  {
    _id: 'p4', name: 'Grand Palais Dining Set', category: 'Dining',
    price: 189999, originalPrice: 229999,
    description: 'Host extraordinary dinners with our Grand Palais 8-seater dining set. Italian marble top with brushed gold base legs.',
    images: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80'],
    stock: 3, featured: true, ratings: 4.7, numReviews: 56,
    specifications: { Material: 'Italian Marble + Steel', Dimensions: '240cm x 100cm x 76cm', Weight: '180 kg', Colors: 'White Marble, Black Marble', Warranty: '10 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-18')
  },
  {
    _id: 'p5', name: 'Monarch Lounge Chair', category: 'Sofa Sets',
    price: 42999, originalPrice: 54999,
    description: 'The Monarch Lounge Chair wraps you in supple leather with a walnut wood frame — the perfect reading companion.',
    images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80'],
    stock: 18, featured: true, ratings: 4.8, numReviews: 178,
    specifications: { Material: 'Full-Grain Leather + Walnut', Dimensions: '80cm x 85cm x 105cm', Weight: '28 kg', Colors: 'Cognac, Ivory, Midnight', Warranty: '5 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-20')
  },
  {
    _id: 'p6', name: 'Versailles Queen Bed', category: 'Beds',
    price: 94999, originalPrice: 119999,
    description: 'A bed worthy of royalty. The Versailles features tufted velvet headboard with antique brass nailhead trim.',
    images: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80'],
    stock: 8, featured: false, ratings: 4.7, numReviews: 92,
    specifications: { Material: 'Velvet + Solid Oak', Dimensions: '160cm x 200cm x 130cm', Weight: '75 kg', Colors: 'Champagne, Dusty Rose', Warranty: '7 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-22')
  },
  {
    _id: 'p7', name: 'Cascade Sheer Curtains', category: 'Blinds',
    price: 12999, originalPrice: 16999,
    description: 'Cascade Sheer Curtains drape elegantly, filtering natural light into a warm golden glow. Perfect for living rooms and bedrooms.',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'],
    stock: 50, featured: false, ratings: 4.5, numReviews: 312,
    specifications: { Material: 'Silk Organza', Dimensions: 'Custom Sizes', Weight: '0.8 kg per panel', Colors: 'Ivory, Champagne, Blush', Warranty: '1 Year' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-25')
  },
  {
    _id: 'p8', name: 'Imperial Coffee Table', category: 'Dining',
    price: 34999, originalPrice: 44999,
    description: 'The Imperial Coffee Table features a tempered smoked glass top over a sculpted brass base — a centrepiece for any living room.',
    images: ['https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=600&q=80'],
    stock: 15, featured: false, ratings: 4.6, numReviews: 145,
    specifications: { Material: 'Brass + Tempered Glass', Dimensions: '120cm x 60cm x 45cm', Weight: '22 kg', Colors: 'Antique Gold, Rose Gold', Warranty: '3 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-01-28')
  },
  {
    _id: 'p9', name: 'Regal Bookshelf', category: 'Accessories',
    price: 28999, originalPrice: 36999,
    description: 'A stunning floor-to-ceiling bookshelf crafted from solid sheesham wood with antique brass hardware.',
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80'],
    stock: 9, featured: false, ratings: 4.4, numReviews: 67,
    specifications: { Material: 'Sheesham Wood + Brass', Dimensions: '90cm x 35cm x 200cm', Weight: '45 kg', Colors: 'Natural, Walnut', Warranty: '5 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-02-01')
  },
  {
    _id: 'p10', name: 'Luxe Floor Lamp', category: 'Accessories',
    price: 9999, originalPrice: 13999,
    description: 'Illuminate your space with this marble-base floor lamp featuring a hand-stitched pleated shade in champagne silk.',
    images: ['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80'],
    stock: 22, featured: false, ratings: 4.5, numReviews: 89,
    specifications: { Material: 'Marble + Brass + Silk', Dimensions: '40cm x 40cm x 165cm', Weight: '8 kg', Colors: 'White Marble, Black Marble', Warranty: '2 Years' },
    reviews: [], isActive: true, createdAt: new Date('2024-02-05')
  },
];

// ── Users (in-memory, starts with just admin) ─────────────────────────────────
const users = [
  {
    _id: 'u1',
    name: 'Admin',
    email: 'admin@realregal.com',
    password: bcrypt.hashSync('Admin@2024', 10),
    role: 'admin',
    phone: '+91 98765 43210',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    wishlist: [],
    address: { street: '12 Luxury Lane', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' }
  }
];

// ── Orders ────────────────────────────────────────────────────────────────────
const orders = [
  {
    _id: 'o1',
    userId: 'u1',
    userName: 'Sample Customer',
    userEmail: 'customer@example.com',
    orderItems: [{ productId: 'p1', name: 'Empress Velvet Sofa', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&q=80', price: 84999, quantity: 1 }],
    shippingAddress: { name: 'Priya Sharma', phone: '+91 98765 43210', address: '123 Marine Drive', city: 'Mumbai', pincode: '400001' },
    paymentMethod: 'upi',
    itemsPrice: 84999, shippingPrice: 0, taxPrice: 15300, totalPrice: 100299,
    status: 'Delivered', isPaid: true, isDelivered: true,
    createdAt: new Date('2024-02-10')
  },
  {
    _id: 'o2',
    userId: 'u1',
    userName: 'Sample Customer 2',
    userEmail: 'customer2@example.com',
    orderItems: [{ productId: 'p2', name: 'Celestial King Bed', image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=100&q=80', price: 124999, quantity: 1 }],
    shippingAddress: { name: 'Arjun Mehta', phone: '+91 87654 32109', address: '45 Park Street', city: 'Delhi', pincode: '110001' },
    paymentMethod: 'card',
    itemsPrice: 124999, shippingPrice: 0, taxPrice: 22500, totalPrice: 147499,
    status: 'Shipped', isPaid: true, isDelivered: false,
    createdAt: new Date('2024-02-14')
  },
];

// ── Visitors ──────────────────────────────────────────────────────────────────
const visitors = [
  { _id: 'v1', name: 'Priya Sharma',  email: 'priya@email.com',   ip: '103.21.44.1', device: 'Desktop', pageCount: 8,  isOnline: true,  lastActive: new Date(), city: 'Mumbai' },
  { _id: 'v2', name: 'Arjun Mehta',   email: 'arjun@email.com',   ip: '182.65.12.4', device: 'Mobile',  pageCount: 5,  isOnline: false, lastActive: new Date(Date.now() - 15 * 60000), city: 'Delhi' },
  { _id: 'v3', name: 'Kavitha Nair',  email: 'kavitha@email.com', ip: '49.204.31.7',  device: 'Desktop', pageCount: 12, isOnline: true,  lastActive: new Date(), city: 'Bengaluru' },
  { _id: 'v4', name: 'Rohit Joshi',   email: 'rohit@email.com',   ip: '117.55.9.23',  device: 'Tablet',  pageCount: 3,  isOnline: false, lastActive: new Date(Date.now() - 30 * 60000), city: 'Pune' },
  { _id: 'v5', name: 'Sneha Reddy',   email: 'sneha@email.com',   ip: '202.88.13.5',  device: 'Mobile',  pageCount: 7,  isOnline: true,  lastActive: new Date(), city: 'Hyderabad' },
];

// ── Carts (userId -> items[]) ─────────────────────────────────────────────────
const carts = {};

// ── Helper: generate simple IDs ──────────────────────────────────────────────
let idCounter = 100;
const newId = (prefix = '') => `${prefix}${++idCounter}_${Date.now()}`;

module.exports = { products, users, orders, visitors, carts, newId };
