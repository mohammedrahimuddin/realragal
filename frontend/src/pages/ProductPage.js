import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import { Stars, Spinner, fmt } from '../components/Shared';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');
  const [imgIdx, setImgIdx] = useState(0);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const r = await api.get(`/products/${id}`);
      setProduct(r.data.product);
      const rel = await api.get(`/products?category=${r.data.product.category}&limit=4`);
      setRelated(rel.data.products.filter(p => p._id !== id).slice(0, 3));
    } catch { toast.error('Product not found.'); navigate('/shop'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); setImgIdx(0); setTab('desc'); setQty(1); }, [id]);

  const handleCart = async () => {
    try { await addToCart(product, qty); toast.success(`${product.name} added to cart!`); }
    catch (err) { toast.error(err.response?.data?.message || 'Could not add to cart.'); }
  };

  const submitReview = async e => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    if (!review.comment.trim()) { toast.error('Please write a comment.'); return; }
    setSubmitting(true);
    try {
      await api.post(`/reviews/${product._id}`, review);
      toast.success('Review added!');
      await load();
      setReview({ rating: 5, comment: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed.'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <Spinner />;
  if (!product) return null;

  const specs = product.specifications || {};

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'48px 24px' }}>
      <button onClick={() => navigate(-1)} style={{ background:'none', border:'none', cursor:'pointer', color:'#C9A96E', fontSize:14, marginBottom:32 }}>← Back</button>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:56, alignItems:'start', marginBottom:64 }}>
        {/* Images */}
        <div>
          <img src={product.images?.[imgIdx] || product.images?.[0] || 'https://via.placeholder.com/600x500'} alt={product.name} style={{ width:'100%', height:500, objectFit:'cover', borderRadius:2 }} />
          {product.images?.length > 1 && (
            <div style={{ display:'flex', gap:8, marginTop:12 }}>
              {product.images.map((img,i) => <img key={i} src={img} alt="" onClick={() => setImgIdx(i)} style={{ width:70, height:70, objectFit:'cover', cursor:'pointer', border:`2px solid ${i===imgIdx ? '#C9A96E' : 'transparent'}`, borderRadius:1, opacity: i===imgIdx ? 1 : 0.6, transition:'all .2s' }} />)}
            </div>
          )}
        </div>
        {/* Info */}
        <div>
          <div style={{ fontSize:11, color:'#C9A96E', letterSpacing:3, textTransform:'uppercase', marginBottom:8 }}>{product.category}</div>
          <div className="playfair" style={{ fontSize:36, color:'#5C3D1E', marginBottom:12, lineHeight:1.2 }}>{product.name}</div>
          <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:20 }}>
            <Stars rating={product.ratings} />
            <span style={{ fontSize:13, color:'#7A6555' }}>({product.numReviews} reviews)</span>
          </div>
          <div style={{ display:'flex', alignItems:'baseline', gap:16, marginBottom:24 }}>
            <span style={{ fontSize:32, fontWeight:700, color:'#5C3D1E' }}>{fmt(product.price)}</span>
            {product.originalPrice > product.price && <><span style={{ fontSize:18, color:'#B8A898', textDecoration:'line-through' }}>{fmt(product.originalPrice)}</span><span style={{ background:'#C9A96E', color:'#fff', fontSize:12, padding:'3px 8px' }}>{Math.round((1-product.price/product.originalPrice)*100)}% off</span></>}
          </div>
          <div style={{ borderTop:'1px solid #E8DDD0', borderBottom:'1px solid #E8DDD0', padding:'20px 0', marginBottom:24 }}>
            <div style={{ fontSize:12, color:'#7A6555', marginBottom:10, letterSpacing:1 }}>QUANTITY</div>
            <div style={{ display:'flex', alignItems:'center', width:140 }}>
              <button onClick={() => setQty(q => Math.max(1,q-1))} style={{ width:40, height:40, background:'#F0E8D8', border:'1px solid #E8DDD0', cursor:'pointer', fontSize:18 }}>-</button>
              <div style={{ width:60, height:40, display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #E8DDD0', borderLeft:'none', borderRight:'none', fontWeight:600 }}>{qty}</div>
              <button onClick={() => setQty(q => Math.min(product.stock,q+1))} style={{ width:40, height:40, background:'#F0E8D8', border:'1px solid #E8DDD0', cursor:'pointer', fontSize:18 }}>+</button>
            </div>
            <div style={{ fontSize:12, color: product.stock<5 ? '#e53935' : 'green', marginTop:8 }}>
              {product.stock===0 ? '❌ Out of Stock' : product.stock<5 ? `⚠️ Only ${product.stock} left` : `✓ In stock (${product.stock})`}
            </div>
          </div>
          <div style={{ display:'flex', gap:12, marginBottom:24 }}>
            <button className="btn-gold" style={{ flex:1, padding:14, fontSize:13, borderRadius:1 }} disabled={product.stock===0} onClick={handleCart}>Add to Cart</button>
            <button className="btn-outline" style={{ flex:1, padding:14, fontSize:13, borderRadius:1 }} disabled={product.stock===0} onClick={() => { handleCart(); navigate('/cart'); }}>Buy Now</button>
          </div>
          <div style={{ display:'flex', gap:24, marginBottom:28 }}>
            {[['🚚','Free Delivery'],['🛡','5 Yr Warranty'],['↩️','30 Day Returns']].map(([ic,l]) => (
              <div key={l} style={{ textAlign:'center', fontSize:12, color:'#7A6555' }}><div style={{ fontSize:20, marginBottom:4 }}>{ic}</div>{l}</div>
            ))}
          </div>
          {/* Tabs */}
          <div style={{ display:'flex', borderBottom:'1px solid #E8DDD0', marginBottom:16 }}>
            {[['desc','Description'],['specs','Specifications'],['reviews','Reviews']].map(([t,l]) => (
              <button key={t} onClick={() => setTab(t)} style={{ padding:'10px 20px', background:'none', border:'none', borderBottom:`2px solid ${tab===t ? '#C9A96E' : 'transparent'}`, cursor:'pointer', fontSize:12, color: tab===t ? '#C9A96E' : '#7A6555', fontFamily:"'Jost',sans-serif", letterSpacing:1, textTransform:'uppercase', marginBottom:-1, transition:'all .2s' }}>{l}</button>
            ))}
          </div>
          {tab==='desc' && <p style={{ fontSize:15, lineHeight:1.8, color:'#7A6555' }}>{product.description}</p>}
          {tab==='specs' && <div>{Object.entries(specs).map(([k,v]) => <div key={k} style={{ display:'flex', gap:16, padding:'10px 0', borderBottom:'1px solid #E8DDD0' }}><div style={{ width:120, fontSize:13, color:'#7A6555', fontWeight:500 }}>{k}</div><div style={{ fontSize:13 }}>{String(v)}</div></div>)}</div>}
          {tab==='reviews' && (
            <div>
              {product.reviews?.length===0 && <div style={{ color:'#7A6555', fontSize:14, marginBottom:20 }}>No reviews yet. Be the first!</div>}
              {product.reviews?.map(r => (
                <div key={r._id} style={{ padding:'14px 0', borderBottom:'1px solid #E8DDD0' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}><strong style={{ fontSize:14 }}>{r.name}</strong><Stars rating={r.rating} size={12} /></div>
                  <div style={{ fontSize:13, color:'#7A6555' }}>{r.comment}</div>
                  <div style={{ fontSize:11, color:'#B8A898', marginTop:4 }}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</div>
                </div>
              ))}
              {user ? (
                <form onSubmit={submitReview} style={{ marginTop:24 }}>
                  <div style={{ fontSize:13, color:'#5C3D1E', fontWeight:600, marginBottom:12 }}>Write a Review</div>
                  <select value={review.rating} onChange={e => setReview(r => ({...r,rating:+e.target.value}))} className="input" style={{ marginBottom:10 }}>{[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars ({'⭐'.repeat(n)})</option>)}</select>
                  <textarea className="input" rows={3} placeholder="Your experience…" value={review.comment} onChange={e => setReview(r => ({...r,comment:e.target.value}))} style={{ resize:'vertical', marginBottom:10 }} />
                  <button type="submit" className="btn-gold" style={{ padding:'10px 28px', fontSize:12, borderRadius:1 }} disabled={submitting}>{submitting ? 'Submitting…' : 'Submit Review'}</button>
                </form>
              ) : <div style={{ marginTop:16, fontSize:13, color:'#7A6555' }}>Please <span onClick={() => navigate('/login')} style={{ color:'#C9A96E', cursor:'pointer' }}>login</span> to write a review.</div>}
            </div>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <div>
          <div className="playfair" style={{ fontSize:28, color:'#5C3D1E', marginBottom:32 }}>Related Products</div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }}>
            {related.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
