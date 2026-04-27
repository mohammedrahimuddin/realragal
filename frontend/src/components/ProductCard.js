import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Stars, fmt } from './Shared';
import api from '../utils/api';

export default function ProductCard({ product: p, wishlistIds = [], onWishlistToggle }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const isWished = wishlistIds.includes(p._id);
  const discount = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;

  const handleCart = async e => {
    e.stopPropagation();
    setAdding(true);
    try { await addToCart(p, 1); toast.success(`${p.name} added to cart!`); }
    catch (err) { toast.error(err.response?.data?.message || 'Could not add to cart.'); }
    finally { setAdding(false); }
  };

  const handleWishlist = async e => {
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    try {
      await api.post(`/wishlist/toggle/${p._id}`);
      onWishlistToggle?.(p._id);
      toast.success(isWished ? 'Removed from wishlist' : 'Added to wishlist ❤️');
    } catch { toast.error('Failed to update wishlist.'); }
  };

  return (
    <div className="product-card" style={{ borderRadius:2 }} onClick={() => navigate(`/product/${p._id}`)}>
      <div style={{ position:'relative' }}>
        <img src={p.images?.[0] || 'https://via.placeholder.com/400x260?text=No+Image'} alt={p.name} className="card-img" />
        <div className="card-overlay">
          <button className="btn-gold" style={{ padding:'10px 18px', fontSize:11, borderRadius:1 }} onClick={handleCart} disabled={adding}>{adding ? '…' : 'Add to Cart'}</button>
          <button className="btn-outline" style={{ padding:'10px 18px', fontSize:11, borderRadius:1, borderColor:'#fff', color:'#fff' }} onClick={e => { e.stopPropagation(); navigate(`/product/${p._id}`); }}>View</button>
        </div>
        <button onClick={handleWishlist} style={{ position:'absolute', top:12, right:12, background: isWished ? '#C9A96E' : 'rgba(255,255,255,.9)', border:'none', borderRadius:'50%', width:36, height:36, cursor:'pointer', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center' }}>
          {isWished ? '❤️' : '🤍'}
        </button>
        {discount > 0 && <div style={{ position:'absolute', top:12, left:12, background:'#C9A96E', color:'#fff', fontSize:11, padding:'3px 8px', fontWeight:600 }}>{discount}% OFF</div>}
        {p.stock === 0 && <div style={{ position:'absolute', inset:0, background:'rgba(255,255,255,.7)', display:'flex', alignItems:'center', justifyContent:'center' }}><span style={{ background:'#555', color:'#fff', padding:'6px 16px', fontSize:11, letterSpacing:2 }}>OUT OF STOCK</span></div>}
        {p.stock > 0 && p.stock < 5 && <div style={{ position:'absolute', bottom:8, left:8, background:'rgba(229,57,53,.9)', color:'#fff', fontSize:10, padding:'2px 8px', letterSpacing:1 }}>Only {p.stock} left</div>}
      </div>
      <div style={{ padding:'20px 16px' }}>
        <div style={{ fontSize:10, color:'#C9A96E', letterSpacing:2, textTransform:'uppercase', marginBottom:5 }}>{p.category}</div>
        <div className="playfair" style={{ fontSize:17, color:'#2C1810', marginBottom:8, fontWeight:600, lineHeight:1.3 }}>{p.name}</div>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:12 }}>
          <Stars rating={p.ratings} size={13} />
          <span style={{ fontSize:11, color:'#7A6555' }}>({p.numReviews || 0})</span>
        </div>
        <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
          <span style={{ fontSize:20, fontWeight:700, color:'#5C3D1E' }}>{fmt(p.price)}</span>
          {p.originalPrice > p.price && <span style={{ fontSize:13, color:'#B8A898', textDecoration:'line-through' }}>{fmt(p.originalPrice)}</span>}
        </div>
      </div>
    </div>
  );
}
