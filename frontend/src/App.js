import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import HomePage     from './pages/HomePage';
import ShopPage     from './pages/ShopPage';
import ProductPage  from './pages/ProductPage';
import CartPage     from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage    from './pages/LoginPage';
import AccountPage  from './pages/AccountPage';
import WishlistPage from './pages/WishlistPage';
import ContactPage  from './pages/ContactPage';
import AdminPage    from './pages/AdminPage';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ minHeight:'calc(100vh - 62px)' }}>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/admin/*" element={<AdminPage />} />
            <Route path="/*" element={
              <Layout>
                <Routes>
                  <Route path="/"           element={<HomePage />} />
                  <Route path="/shop"       element={<ShopPage />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                  <Route path="/cart"       element={<CartPage />} />
                  <Route path="/contact"    element={<ContactPage />} />
                  <Route path="/login"      element={<LoginPage />} />
                  <Route path="/checkout"   element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
                  <Route path="/account"    element={<PrivateRoute><AccountPage /></PrivateRoute>} />
                  <Route path="/wishlist"   element={<WishlistPage />} />
                  <Route path="*"           element={<Navigate to="/" />} />
                </Routes>
              </Layout>
            } />
          </Routes>
          <ToastContainer position="bottom-right" autoClose={2500}
            toastStyle={{ fontFamily:"'Jost',sans-serif", background:'#5C3D1E', color:'#fff', borderLeft:'4px solid #C9A96E' }} />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
