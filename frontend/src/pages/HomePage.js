import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import { Spinner } from '../components/Shared';

const HEROES = [
  { img:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1600&q=80', tag:'New Collection 2025', h1:'Timeless', h2:'Designs', sub:'Luxurious Living' },
  { img:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=80', tag:'Luxury Bedrooms',    h1:'Royal',    h2:'Comfort', sub:'Sleep in Grandeur' },
  { img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80',    tag:'Sofa Collections',  h1:'Elegant',  h2:'Living',  sub:'Where Art Meets Comfort' },
];
const CATS = [
  { name:'Blinds',    img:'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=500&q=80' },
  { name:'Beds',      img:'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=500&q=80' },
  { name:'Sofa Sets', img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80' },
  { name:'Dining',    img:'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500&q=80' },
];
const TESTIMONIALS = [
  { name:'Priya Sharma', city:'Mumbai',    rating:5, text:'Real Regal transformed my living room into something out of a magazine. The quality is unmatched!', init:'PS' },
  { name:'Arjun Mehta',  city:'Delhi',     rating:5, text:'The Empress Sofa arrived immaculately packed. Every stitch is perfect. Worth every rupee!', init:'AM' },
  { name:'Kavitha Nair', city:'Bengaluru', rating:5, text:'Exceptional service and the beds are absolutely divine. My bedroom is a sanctuary now.', init:'KN' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [heroIdx, setHeroIdx] = useState(0);
  const [testIdx, setTestIdx] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [email, setEmail]       = useState('');

  useEffect(() => { api.get('/products?featured=true&limit=4').then(r => setProducts(r.data.products)).catch(() => {}).finally(() => setLoading(false)); }, []);
  useEffect(() => { const t = setInterval(() => setHeroIdx(p => (p+1)%HEROES.length), 5000); return () => clearInterval(t); }, []);
  useEffect(() => { const t = setInterval(() => setTestIdx(p => (p+1)%TESTIMONIALS.length), 4000); return () => clearInterval(t); }, []);

  // Visitor tracking
  useEffect(() => {
    let sid = localStorage.getItem('rr_session');
    if (!sid) { sid = Math.random().toString(36).slice(2); localStorage.setItem('rr_session', sid); }
    api.post('/visitors/track', { sessionId: sid, page:'/', userAgent: navigator.userAgent }).catch(() => {});
  }, []);

  const h = HEROES[heroIdx];

  return (
    <div>
      {/* Hero */}
      <div style={{ position:'relative', height:'92vh', overflow:'hidden' }}>
        {HEROES.map((hr, i) => <img key={i} src={hr.img} alt="" style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity: i===heroIdx ? 1 : 0, transition:'opacity 1.2s', filter:'brightness(0.5)' }} />)}
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right,rgba(26,18,9,.75) 40%,transparent)' }} />
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', padding:'0 8%' }}>
          <div className="fade-up">
            <div style={{ fontSize:11, letterSpacing:5, color:'#C9A96E', textTransform:'uppercase', marginBottom:16 }}>{h.tag}</div>
            <div className="playfair" style={{ fontSize:72, color:'#fff', lineHeight:1.05, fontWeight:700 }}>
              {h.h1}<br /><span style={{ fontStyle:'italic', color:'#E8D5B0' }}>{h.h2}</span>
            </div>
            <div className="cormorant" style={{ fontSize:26, color:'#D9C9A8', marginTop:12, marginBottom:36, fontWeight:300 }}>{h.sub}</div>
            <button className="btn-gold" style={{ padding:'16px 44px', fontSize:13, borderRadius:1 }} onClick={() => navigate('/shop')}>Shop Now</button>
          </div>
        </div>
        <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', display:'flex', gap:10 }}>
          {HEROES.map((_, i) => <button key={i} onClick={() => setHeroIdx(i)} style={{ width: i===heroIdx ? 28 : 8, height:8, borderRadius:4, background: i===heroIdx ? '#C9A96E' : 'rgba(255,255,255,.4)', border:'none', cursor:'pointer', transition:'all .3s' }} />)}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background:'#5C3D1E', padding:'20px 0' }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', textAlign:'center' }}>
          {[['500+','Premium Products'],['15+','Years Legacy'],['10K+','Happy Homes'],['100%','Quality Assured']].map(([n,l]) => (
            <div key={l} style={{ padding:'10px 0', borderRight:'1px solid rgba(201,169,110,.2)' }}>
              <div className="playfair" style={{ fontSize:28, color:'#C9A96E', fontWeight:700 }}>{n}</div>
              <div style={{ fontSize:11, color:'#D9C9A8', letterSpacing:1, textTransform:'uppercase', marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ maxWidth:1200, margin:'80px auto', padding:'0 24px' }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div className="section-label">Explore</div>
          <div className="section-title">Our Top Categories</div>
          <div className="divider" />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }}>
          {CATS.map(cat => (
            <div key={cat.name} className="product-card" style={{ position:'relative', height:340, borderRadius:2 }} onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.name)}`)}>
              <img src={cat.img} alt={cat.name} className="card-img" style={{ height:'100%' }} />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(26,18,9,.8) 40%,transparent)' }} />
              <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:24 }}>
                <div className="playfair" style={{ fontSize:22, color:'#fff', marginBottom:12 }}>{cat.name}</div>
                <button className="btn-outline" style={{ padding:'7px 18px', fontSize:11, borderRadius:1, borderColor:'#E8D5B0', color:'#E8D5B0' }}>Shop Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ background:'#F0E8D8', padding:'80px 0' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px' }}>
          <div style={{ textAlign:'center', marginBottom:48 }}>
            <div className="section-label">Handpicked</div>
            <div className="section-title">Featured Products</div>
            <div className="divider" />
          </div>
          {loading ? <Spinner /> : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }}>
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign:'center', marginTop:44 }}>
            <button className="btn-gold" style={{ padding:'14px 44px', fontSize:13, borderRadius:1 }} onClick={() => navigate('/shop')}>View All Products</button>
          </div>
        </div>
      </div>

      {/* Collections */}
      <div style={{ maxWidth:1200, margin:'80px auto', padding:'0 24px' }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div className="section-label">Curated</div>
          <div className="section-title">Featured Collections</div>
          <div className="divider" />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }}>
          {[
            { title:'Sophisticated Dining', img:'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80', sub:'Where every meal is a ceremony', cat:'Dining' },
            { title:'Luxury Bedrooms',      img:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80', sub:'Rest like royalty every night',    cat:'Beds' },
            { title:'Elegant Living Rooms', img:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80', sub:'Create your signature space',       cat:'Sofa Sets' },
          ].map(c => (
            <div key={c.title} className="product-card" style={{ position:'relative', height:400, borderRadius:2 }} onClick={() => navigate(`/shop?category=${encodeURIComponent(c.cat)}`)}>
              <img src={c.img} alt={c.title} className="card-img" style={{ height:'100%' }} />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(26,18,9,.85) 50%,transparent)' }} />
              <div style={{ position:'absolute', bottom:32, left:32, right:32 }}>
                <div className="playfair" style={{ fontSize:24, color:'#fff', marginBottom:8 }}>{c.title}</div>
                <div className="cormorant" style={{ fontSize:16, color:'#E8D5B0', fontWeight:300, marginBottom:16 }}>{c.sub}</div>
                <button className="btn-outline" style={{ padding:'8px 20px', fontSize:11, borderRadius:1, borderColor:'#E8D5B0', color:'#E8D5B0' }}>Explore →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ background:'#1A1209', padding:'80px 0' }}>
        <div style={{ maxWidth:900, margin:'0 auto', padding:'0 24px', textAlign:'center' }}>
          <div className="section-label">Testimonials</div>
          <div className="playfair" style={{ fontSize:36, color:'#fff', marginTop:8 }}>What Our Clients Say</div>
          <div className="divider" />
          <div style={{ marginTop:48, minHeight:200 }}>
            {TESTIMONIALS.map((t, i) => i === testIdx && (
              <div key={i} className="fade-up">
                <div style={{ fontSize:60, color:'#C9A96E', lineHeight:1, marginBottom:16, fontFamily:'Georgia' }}>"</div>
                <div className="cormorant" style={{ fontSize:22, color:'#fff', lineHeight:1.7, fontWeight:300, marginBottom:24 }}>{t.text}</div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:16 }}>
                  <div style={{ width:48, height:48, borderRadius:'50%', background:'#C9A96E', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:16 }}>{t.init}</div>
                  <div style={{ textAlign:'left' }}>
                    <div style={{ color:'#fff', fontWeight:500 }}>{t.name}</div>
                    <div style={{ color:'#888', fontSize:13 }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:32 }}>
            {TESTIMONIALS.map((_, i) => <button key={i} onClick={() => setTestIdx(i)} style={{ width: i===testIdx ? 24 : 8, height:8, borderRadius:4, background: i===testIdx ? '#C9A96E' : 'rgba(255,255,255,.2)', border:'none', cursor:'pointer', transition:'all .3s' }} />)}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ background:'#F0E8D8', padding:'60px 24px', textAlign:'center' }}>
        <div className="section-label">Stay Connected</div>
        <div className="section-title" style={{ textAlign:'center', marginBottom:8 }}>Subscribe to Our Newsletter</div>
        <div className="cormorant" style={{ fontSize:18, color:'#7A6555', marginBottom:32 }}>Get exclusive offers, new arrivals & interior inspiration</div>
        <form onSubmit={e => { e.preventDefault(); if (email) { toast.success('Subscribed! Welcome to Real Regal ✨'); setEmail(''); } }} style={{ display:'flex', maxWidth:500, margin:'0 auto' }}>
          <input className="input" style={{ flex:1, borderRight:'none' }} placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} />
          <button type="submit" className="btn-gold" style={{ padding:'12px 28px', fontSize:12, borderRadius:0, whiteSpace:'nowrap' }}>Subscribe</button>
        </form>
      </div>
    </div>
  );
}
