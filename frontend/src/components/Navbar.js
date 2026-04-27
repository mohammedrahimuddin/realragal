import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems }   = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch]   = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [dropdown, setDropdown]     = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const handleSearch = e => {
    e.preventDefault();
    if (search.trim()) { navigate(`/shop?search=${encodeURIComponent(search.trim())}`); setSearchOpen(false); setSearch(''); }
  };

  const active = p => location.pathname === p;

  return (
    <nav style={{ position:'sticky', top:0, zIndex:1000, background:'rgba(250,247,242,0.97)', backdropFilter:'blur(12px)', borderBottom:'1px solid #E8DDD0', boxShadow: scrolled ? '0 4px 24px rgba(92,61,30,.08)' : 'none', transition:'box-shadow .3s' }}>
      <div style={{ maxWidth:1300, margin:'0 auto', padding:'0 24px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:66 }}>

          {/* Logo */}
          <Link to="/" style={{ textDecoration:'none' }}>
            <div className="playfair" style={{ fontSize:22, fontWeight:700, color:'#5C3D1E', letterSpacing:1 }}>REAL REGAL</div>
            <div style={{ fontSize:9, letterSpacing:5, color:'#C9A96E', textTransform:'uppercase', marginTop:-2 }}>Furnishing</div>
          </Link>

          {/* Nav links */}
          <div className="hide-mobile" style={{ display:'flex', gap:36 }}>
            {[['/', 'Home'], ['/shop', 'Shop'], ['/contact', 'Contact']].map(([path, label]) => (
              <Link key={path} to={path} style={{ textDecoration:'none', fontSize:12, letterSpacing:2, textTransform:'uppercase', fontWeight:500, color: active(path) ? '#C9A96E' : '#2C1810', paddingBottom:4, borderBottom:`2px solid ${active(path) ? '#C9A96E' : 'transparent'}`, transition:'all .3s' }}>{label}</Link>
            ))}
          </div>

          {/* Icons */}
          <div style={{ display:'flex', alignItems:'center', gap:18 }}>
            <button onClick={() => setSearchOpen(s => !s)} style={{ background:'none', border:'none', cursor:'pointer', fontSize:18 }}>🔍</button>

            <Link to="/wishlist" style={{ position:'relative', fontSize:18, textDecoration:'none' }}>🤍</Link>

            <Link to="/cart" style={{ position:'relative', textDecoration:'none', fontSize:18 }}>
              🛍
              {totalItems > 0 && <span className="nav-badge">{totalItems}</span>}
            </Link>

            {user ? (
              <div style={{ position:'relative' }}>
                <button onClick={() => setDropdown(d => !d)} style={{ background:'#C9A96E', border:'none', borderRadius:'50%', width:34, height:34, cursor:'pointer', color:'#fff', fontWeight:700, fontSize:14 }}>
                  {user.name[0].toUpperCase()}
                </button>
                {dropdown && (
                  <div onClick={() => setDropdown(false)} style={{ position:'absolute', right:0, top:42, background:'#fff', border:'1px solid #E8DDD0', minWidth:160, zIndex:200, boxShadow:'0 8px 24px rgba(0,0,0,.08)' }}>
                    <Link to="/account" style={{ display:'block', padding:'12px 16px', textDecoration:'none', color:'#2C1810', fontSize:13, borderBottom:'1px solid #E8DDD0' }}>My Account</Link>
                    <Link to="/account" style={{ display:'block', padding:'12px 16px', textDecoration:'none', color:'#2C1810', fontSize:13, borderBottom:'1px solid #E8DDD0' }}>My Orders</Link>
                    <button onClick={() => { logout(); navigate('/'); }} style={{ display:'block', width:'100%', padding:'12px 16px', textAlign:'left', background:'none', border:'none', cursor:'pointer', color:'#e53935', fontSize:13 }}>Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" style={{ padding:'8px 18px', border:'1.5px solid #C9A96E', color:'#C9A96E', textDecoration:'none', fontSize:11, letterSpacing:1.5, textTransform:'uppercase' }}>Login</Link>
            )}

            <Link to="/admin" style={{ fontSize:11, color:'#B8A898', letterSpacing:1, textTransform:'uppercase', textDecoration:'none' }}>Admin</Link>
          </div>
        </div>

        {searchOpen && (
          <form onSubmit={handleSearch} style={{ padding:'12px 0', borderTop:'1px solid #E8DDD0' }}>
            <input className="input" style={{ maxWidth:500 }} placeholder="Search furniture, blinds, beds…" value={search} onChange={e => setSearch(e.target.value)} autoFocus />
          </form>
        )}
      </div>
    </nav>
  );
}
