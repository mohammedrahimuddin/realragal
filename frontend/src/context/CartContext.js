import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [serverCart, setServerCart] = useState({ items: [] });
  const [localCart, setLocalCart]   = useState(() => JSON.parse(localStorage.getItem('rr_cart') || '[]'));

  const fetchCart = useCallback(async () => {
    if (!user) return;
    try { const res = await api.get('/cart'); setServerCart(res.data.cart); } catch {}
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);
  useEffect(() => { localStorage.setItem('rr_cart', JSON.stringify(localCart)); }, [localCart]);

  const addToCart = async (product, quantity = 1) => {
    if (user) {
      const res = await api.post('/cart/add', { productId: product._id, quantity });
      setServerCart(res.data.cart);
    } else {
      setLocalCart(prev => {
        const ex = prev.find(i => i._id === product._id);
        if (ex) return prev.map(i => i._id === product._id ? { ...i, quantity: i.quantity + quantity } : i);
        return [...prev, { ...product, quantity }];
      });
    }
  };

  const updateQty = async (productId, quantity) => {
    if (user) {
      const res = await api.put('/cart/update', { productId, quantity });
      setServerCart(res.data.cart);
    } else {
      setLocalCart(prev => quantity <= 0 ? prev.filter(i => i._id !== productId) : prev.map(i => i._id === productId ? { ...i, quantity } : i));
    }
  };

  const removeFromCart = async (productId) => {
    if (user) {
      await api.delete(`/cart/remove/${productId}`);
      setServerCart(prev => ({ ...prev, items: prev.items.filter(i => i.productId !== productId) }));
    } else {
      setLocalCart(prev => prev.filter(i => i._id !== productId));
    }
  };

  const clearCart = async () => {
    if (user) { await api.delete('/cart/clear'); setServerCart({ items: [] }); }
    else setLocalCart([]);
  };

  const items = user
    ? serverCart.items.map(i => ({ _id: i.productId, productId: i.productId, name: i.product?.name, price: i.price, image: i.product?.images?.[0], stock: i.product?.stock, quantity: i.quantity }))
    : localCart.map(i => ({ ...i, productId: i._id, image: i.images?.[0] }));

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalItems, totalPrice, addToCart, updateQty, removeFromCart, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
