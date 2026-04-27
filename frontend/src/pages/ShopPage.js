// ShopPage.js
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import { Spinner, fmt } from '../components/Shared';

const CATS = ['All','Sofa Sets','Beds','Blinds','Dining','Accessories'];

export function ShopPage() {
  const [sp, setSp] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

  const category = sp.get('category') || 'All';
  const search   = sp.get('search')   || '';
  const sort     = sp.get('sort')     || 'popular';
  const maxPrice = sp.get('maxPrice') || '300000';
  const page     = parseInt(sp.get('page') || '1');

  const setParam = (k, v) => { const p = new URLSearchParams(sp); p.set(k, v); p.set('page','1'); setSp(p); };

  useEffect(() => {
    setLoading(true);
    const q = new URLSearchParams({ limit:12, page });
    if (category !== 'All') q.set('category', category);
    if (search) q.set('search', search);
    if (sort)   q.set('sort', sort);
    q.set('maxPrice', maxPrice);
    api.get(`/products?${q}`).then(r => { setProducts(r.data.products); setTotal(r.data.total); }).catch(() => {}).finally(() => setLoading(false));
  }, [category, search, sort, maxPrice, page]);

  return (
    <div style={{ maxWidth:1300, margin:'0 auto', padding:'48px 24px' }}>
      <div style={{ marginBottom:40 }}>
        <div className="section-label">Collection</div>
        <div className="section-title">Our Products</div>
        <div className="divider" style={{ margin:'12px 0' }} />
        {search && <div style={{ fontSize:14, color:'#7A6555' }}>Results for: <strong>"{search}"</strong></div>}
      </div>
      <div style={{ display:'flex', gap:40, alignItems:'flex-start' }}>
        {/* Filters */}
        <div className="hide-mobile" style={{ width:240, flexShrink:0 }}>
          <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:24 }}>
            <div style={{ fontWeight:600, fontSize:12, letterSpacing:2, textTransform:'uppercase', color:'#5C3D1E', marginBottom:20 }}>Filters</div>
            <div style={{ marginBottom:24 }}>
              <div style={{ fontSize:11, letterSpacing:1.5, textTransform:'uppercase', color:'#7A6555', marginBottom:12 }}>Category</div>
              {CATS.map(c => <div key={c} onClick={() => setParam('category',c)} style={{ padding:'8px 12px', marginBottom:4, cursor:'pointer', background: category===c ? '#C9A96E' : 'transparent', color: category===c ? '#fff' : '#2C1810', fontSize:13, transition:'all .2s', borderRadius:1 }}>{c}</div>)}
            </div>
            <div style={{ marginBottom:24 }}>
              <div style={{ fontSize:11, letterSpacing:1.5, textTransform:'uppercase', color:'#7A6555', marginBottom:12 }}>Max Price: ₹{Number(maxPrice).toLocaleString('en-IN')}</div>
              <input type="range" min={5000} max={300000} step={5000} value={+maxPrice} onChange={e => setParam('maxPrice', e.target.value)} style={{ width:'100%', accentColor:'#C9A96E' }} />
            </div>
            <div>
              <div style={{ fontSize:11, letterSpacing:1.5, textTransform:'uppercase', color:'#7A6555', marginBottom:12 }}>Sort By</div>
              {[['popular','Most Popular'],['rating','Highest Rated'],['price-asc','Price: Low to High'],['price-desc','Price: High to Low'],['newest','Newest First']].map(([v,l]) =>
                <div key={v} onClick={() => setParam('sort',v)} style={{ padding:'8px 12px', marginBottom:4, cursor:'pointer', background: sort===v ? '#C9A96E' : 'transparent', color: sort===v ? '#fff' : '#2C1810', fontSize:13, transition:'all .2s', borderRadius:1 }}>{l}</div>
              )}
            </div>
          </div>
        </div>
        {/* Grid */}
        <div style={{ flex:1 }}>
          <div style={{ marginBottom:16, color:'#7A6555', fontSize:13 }}>{total} products found</div>
          {loading ? <Spinner /> : products.length === 0 ? (
            <div style={{ textAlign:'center', padding:'80px 0', color:'#7A6555' }}><div style={{ fontSize:48, marginBottom:16 }}>🔍</div><div className="playfair" style={{ fontSize:24 }}>No products found</div></div>
          ) : (
            <>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }}>
                {products.map(p => <ProductCard key={p._id} product={p} wishlistIds={wishlist} onWishlistToggle={id => setWishlist(w => w.includes(id) ? w.filter(x => x!==id) : [...w,id])} />)}
              </div>
              {total > 12 && (
                <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:48 }}>
                  {Array.from({ length:Math.ceil(total/12) },(_,i) => (
                    <button key={i+1} onClick={() => { const p = new URLSearchParams(sp); p.set('page',i+1); setSp(p); }} style={{ width:36, height:36, background: page===i+1 ? '#C9A96E' : 'transparent', color: page===i+1 ? '#fff' : '#2C1810', border:`1px solid ${page===i+1 ? '#C9A96E' : '#E8DDD0'}`, cursor:'pointer', fontSize:13, transition:'all .2s' }}>{i+1}</button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default ShopPage;
