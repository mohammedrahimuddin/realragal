import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import { Spinner } from '../components/Shared';
import { useAuth } from '../context/AuthContext';

export default function WishlistPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    api.get('/wishlist')
      .then(r => setWishlist(r.data.wishlist))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const ids = wishlist.map(p => p._id);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
      <div className="section-label">Saved Items</div>
      <div className="section-title">Your Wishlist</div>
      <div className="divider" style={{ margin: '12px 0 40px' }} />

      {!user ? (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🤍</div>
          <div className="playfair" style={{ fontSize: 28, color: '#5C3D1E', marginBottom: 8 }}>Sign in to see your wishlist</div>
          <div style={{ color: '#7A6555', marginBottom: 32 }}>Save pieces that inspire you</div>
          <button className="btn-gold" style={{ padding: '14px 40px', fontSize: 13, borderRadius: 1 }} onClick={() => navigate('/login')}>Sign In</button>
        </div>
      ) : loading ? <Spinner /> : wishlist.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🤍</div>
          <div className="playfair" style={{ fontSize: 28, color: '#5C3D1E', marginBottom: 8 }}>Your wishlist is empty</div>
          <div style={{ color: '#7A6555', marginBottom: 32 }}>Save pieces that inspire you</div>
          <button className="btn-gold" style={{ padding: '14px 40px', fontSize: 13, borderRadius: 1 }} onClick={() => navigate('/shop')}>Explore Collection</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
          {wishlist.map(p => (
            <ProductCard key={p._id} product={p} wishlistIds={ids}
              onWishlistToggle={id => setWishlist(w => w.filter(x => x._id !== id))} />
          ))}
        </div>
      )}
    </div>
  );
}
