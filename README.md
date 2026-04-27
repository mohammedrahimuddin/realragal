# 👑 Real Regal Furnishing — Full Stack (No Database)

All data lives in memory. No MongoDB, no setup. Just install and run.

---

## 🚀 Quick Start

### Terminal 1 — Backend
```
cd backend
npm install
npm run dev
```
You should see:
```
👑 ─────────────────────────────────────────
   REAL REGAL FURNISHING  — Backend API
   🚀 Running at http://localhost:5000
   📦 Mode: In-Memory (no database)Admin@2024
   🔑 Admin: admin@realregal.com / 
👑 ─────────────────────────────────────────
```

### Terminal 2 — Frontend
```
cd frontend
npm install
npm start
```
Opens at **http://localhost:3000**

---

## 🔑 Login Credentials

| Role  | Email                 | Password   |
|-------|-----------------------|------------|
| Admin | admin@realregal.com   | Admin@2024 |
| User  | Register on /login    | Any        |

---

## ⚠️ Important: Data Resets on Restart

Since there is no database, all data (new users, orders, cart items, stock changes) resets when you restart the backend server. This is fine for development and demos.

---

## 📁 Project Structure

```
realregal/
├── backend/
│   ├── data.js          ← All in-memory data (products, users, orders)
│   ├── server.js        ← Express server
│   ├── middleware/
│   │   └── auth.js      ← JWT auth (no DB)
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── cart.js
│   │   ├── wishlist.js
│   │   ├── reviews.js
│   │   ├── admin.js
│   │   └── visitors.js
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── index.js
    │   ├── index.css
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── ProductCard.js
    │   │   └── Shared.js
    │   └── pages/
    │       ├── HomePage.js
    │       ├── ShopPage.js
    │       ├── ProductPage.js
    │       ├── CartPage.js
    │       ├── CheckoutPage.js
    │       ├── LoginPage.js
    │       ├── AccountPage.js
    │       ├── WishlistPage.js
    │       ├── ContactPage.js
    │       └── AdminPage.js
    └── package.json
```

---

## ✨ Features

**Customer Side**
- Home page with hero slider, categories, featured products, testimonials
- Shop with filters (category, price range, sort)
- Product detail with image gallery, specs, reviews
- Cart (works for guests too via localStorage)
- Checkout with COD / UPI / Card / Razorpay options
- Order confirmation screen
- Account page with order history
- Wishlist
- Contact page

**Admin Panel** (`/admin`)
- Login: admin@realregal.com / Admin@2024
- Dashboard with revenue stats, recent orders, sales by category
- Visitor tracking (online/offline status)
- Product management (add, edit, remove)
- Order management (view all, update status)
- User management (view, block/activate)
- Daily stock management (+/- controls)

---

## 🔄 When You're Ready to Add MongoDB

Replace `data.js` with Mongoose models and swap the route logic.
All the API endpoints and frontend code stay exactly the same.
