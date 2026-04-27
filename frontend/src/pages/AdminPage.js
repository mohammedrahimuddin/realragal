import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Spinner, fmt } from '../components/Shared';

const G = {
  gold:'#C9A96E', brown:'#5C3D1E', beige:'#F0E8D8',
  beigeDeep:'#D9C9A8', text:'#2C1810', textLight:'#7A6555',
  textMuted:'#B8A898', border:'#E8DDD0', card:'#FFFDF8', dark:'#1A1209'
};

// ── Admin Login ───────────────────────────────────────────────────────────────
function AdminLogin() {
  const { adminLogin, loading } = useAuth();
  const navigate = useNavigate();
  const [creds, setCreds] = useState({ email: '', password: '' });

  const submit = async e => {
    e.preventDefault();
    const result = await adminLogin(creds.email, creds.password);
    if (result.success) { toast.success('Welcome, Admin! 👑'); navigate('/admin/dashboard'); }
    else toast.error(result.message);
  };

  return (
    <div style={{ minHeight: '100vh', background: G.dark, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ width: 72, height: 72, background: `linear-gradient(135deg,${G.gold},${G.brown})`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 32 }}>👑</div>
          <div className="playfair" style={{ fontSize: 28, color: G.gold }}>Admin Panel</div>
          <div style={{ fontSize: 11, color: G.textMuted, marginTop: 4, letterSpacing: 3, textTransform: 'uppercase' }}>Real Regal Furnishing</div>
        </div>
        <div style={{ background: '#251a0e', border: `1px solid rgba(201,169,110,.2)`, padding: 36, borderRadius: 2 }}>
          <form onSubmit={submit}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: G.textMuted, marginBottom: 6, letterSpacing: 1 }}>ADMIN EMAIL</div>
              <input className="input" style={{ background: '#1a1209', borderColor: 'rgba(201,169,110,.3)', color: '#fff' }} value={creds.email} onChange={e => setCreds(c => ({ ...c, email: e.target.value }))} placeholder="admin@realregal.com" />
            </div>
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, color: G.textMuted, marginBottom: 6, letterSpacing: 1 }}>PASSWORD</div>
              <input className="input" type="password" style={{ background: '#1a1209', borderColor: 'rgba(201,169,110,.3)', color: '#fff' }} value={creds.password} onChange={e => setCreds(c => ({ ...c, password: e.target.value }))} placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-gold" style={{ width: '100%', padding: 15, fontSize: 13, borderRadius: 1 }} disabled={loading}>{loading ? 'Signing in…' : 'Sign In to Dashboard'}</button>
          </form>
          <div style={{ fontSize: 12, color: G.textMuted, textAlign: 'center', marginTop: 20 }}>
            admin@realregal.com / Admin@2024
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Sidebar Layout ────────────────────────────────────────────────────────────
function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const current  = location.pathname.split('/')[2] || 'dashboard';

  const tabs = [['dashboard','📊','Dashboard'],['visitors','👥','Visitors'],['products','📦','Products'],['orders','🛒','Orders'],['users','👤','Users'],['stock','📈','Stock']];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div style={{ width: 230, background: G.dark, padding: '24px 0', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 24px 28px', borderBottom: '1px solid rgba(255,255,255,.06)', marginBottom: 8 }}>
          <div className="playfair" style={{ fontSize: 18, color: G.gold }}>REAL REGAL</div>
          <div style={{ fontSize: 10, color: G.textMuted, marginTop: 2, letterSpacing: 3, textTransform: 'uppercase' }}>Admin Panel</div>
        </div>
        {tabs.map(([t, ic, l]) => (
          <div key={t} onClick={() => navigate(`/admin/${t}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 24px', cursor: 'pointer', background: current === t ? `${G.gold}18` : 'transparent', borderLeft: `3px solid ${current === t ? G.gold : 'transparent'}`, color: current === t ? G.gold : G.beigeDeep, fontSize: 14, transition: 'all .2s' }}>
            <span>{ic}</span>{l}
          </div>
        ))}
        <div style={{ marginTop: 'auto', padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: G.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>{user?.name?.[0]?.toUpperCase()}</div>
            <div><div style={{ color: G.beigeDeep, fontSize: 13 }}>{user?.name}</div><div style={{ color: G.textMuted, fontSize: 11 }}>Admin</div></div>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff7070', fontSize: 13 }}>🚪 Logout</button>
        </div>
      </div>
      <div style={{ flex: 1, background: '#f5f1eb', overflow: 'auto' }}>
        <div style={{ padding: 32 }}>{children}</div>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get('/admin/stats').then(r => setStats(r.data.stats)).catch(() => {}); }, []);
  if (!stats) return <Spinner />;

  const cards = [
    ['Total Revenue',  stats.totalRevenue ? fmt(stats.totalRevenue) : '₹0', G.gold],
    ['Total Orders',   stats.totalOrders,  G.brown],
    ['Customers',      stats.totalUsers,   '#4CAF50'],
    ['Products',       stats.totalProducts,'#7986CB'],
  ];

  return (
    <div>
      <div className="playfair" style={{ fontSize: 28, color: G.brown, marginBottom: 32 }}>Dashboard</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, marginBottom: 40 }}>
        {cards.map(([l, v, c]) => (
          <div key={l} style={{ background: G.card, border: `1px solid ${G.border}`, padding: 24, borderRadius: 2, borderTop: `3px solid ${c}` }}>
            <div style={{ fontSize: 11, color: G.textLight, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>{l}</div>
            <div className="playfair" style={{ fontSize: 28, color: G.text, fontWeight: 700 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 24 }}>
        {/* Recent Orders */}
        <div style={{ background: G.card, border: `1px solid ${G.border}`, padding: 24, borderRadius: 2 }}>
          <div style={{ fontWeight: 600, color: G.brown, marginBottom: 20 }}>Recent Orders</div>
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {stats.recentOrders?.map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>#{o._id.toString().slice(-8).toUpperCase()}</td>
                  <td>{o.userName || 'N/A'}</td>
                  <td style={{ fontWeight: 600, color: G.brown }}>{fmt(o.totalPrice)}</td>
                  <td><span className="status-badge" style={{ background: '#e3f2fd', color: '#1565c0' }}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Sales by Category */}
        <div style={{ background: G.card, border: `1px solid ${G.border}`, padding: 24, borderRadius: 2 }}>
          <div style={{ fontWeight: 600, color: G.brown, marginBottom: 20 }}>Sales by Category</div>
          {stats.salesByCategory?.map((s, i) => {
            const colors = [G.gold, G.brown, '#7986CB', '#4CAF50', '#FF7043'];
            const total  = stats.salesByCategory.reduce((a, x) => a + x.count, 0);
            const pct    = total ? Math.round(s.count / total * 100) : 0;
            return (
              <div key={s._id} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}><span>{s._id}</span><span style={{ fontWeight: 600 }}>{pct}%</span></div>
                <div style={{ height: 6, background: G.beige, borderRadius: 3 }}><div style={{ height: 6, width: `${pct}%`, background: colors[i % colors.length], borderRadius: 3 }} /></div>
              </div>
            );
          })}
          {stats.lowStockProducts?.length > 0 && (
            <div style={{ marginTop: 20, borderTop: `1px solid ${G.border}`, paddingTop: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#e53935', marginBottom: 10 }}>⚠️ Low Stock Alerts</div>
              {stats.lowStockProducts.map(p => (
                <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                  <span>{p.name}</span><span style={{ color: '#e53935', fontWeight: 600 }}>{p.stock} left</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Visitors ──────────────────────────────────────────────────────────────────
function Visitors() {
  const [data, setData] = useState({ visitors: [], onlineCount: 0 });
  useEffect(() => { api.get('/visitors').then(r => setData(r.data)).catch(() => {}); }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div className="playfair" style={{ fontSize: 28, color: G.brown }}>Visitors</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#e8f5e9', padding: '8px 16px', borderRadius: 20 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50', display: 'inline-block' }} />
          <span style={{ fontSize: 13, color: '#2e7d32', fontWeight: 500 }}>{data.onlineCount} Online Now</span>
        </div>
      </div>
      <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 2, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead><tr><th>Visitor</th><th>Email</th><th>Device</th><th>Pages</th><th>Last Active</th><th>Status</th></tr></thead>
          <tbody>
            {data.visitors.map(v => (
              <tr key={v._id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: G.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{(v.name||'G')[0].toUpperCase()}</div>
                    <div><div style={{ fontSize: 13, fontWeight: 500 }}>{v.name||'Guest'}</div><div style={{ fontSize: 11, color: G.textMuted }}>{v.ip}</div></div>
                  </div>
                </td>
                <td style={{ fontSize: 12, color: G.textLight }}>{v.email||'—'}</td>
                <td style={{ fontSize: 12 }}>{v.device||'Desktop'}</td>
                <td style={{ fontSize: 13, fontWeight: 600 }}>{v.pageCount}</td>
                <td style={{ fontSize: 12, color: G.textLight }}>{new Date(v.lastActive).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</td>
                <td><span className="status-badge" style={{ background: v.isOnline ? '#e8f5e9' : G.beige, color: v.isOnline ? '#2e7d32' : G.textLight }}>{v.isOnline ? '🟢 Online' : '⚫ Offline'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Products ──────────────────────────────────────────────────────────────────
function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [form, setForm] = useState({ name:'', category:'Sofa Sets', price:'', originalPrice:'', description:'', stock:'', images:'', featured:false });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const load = () => { setLoading(true); api.get('/products?limit=100').then(r => setProducts(r.data.products)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(load, []);

  const save = async () => {
    if (!form.name || !form.price) { toast.error('Name and price required.'); return; }
    try {
      const payload = { ...form, price: +form.price, originalPrice: +form.originalPrice||0, stock: +form.stock||0, images: form.images.split(',').map(s=>s.trim()).filter(Boolean) };
      if (editing) { await api.put(`/products/${editing._id}`, payload); toast.success('Product updated!'); }
      else { await api.post('/products', payload); toast.success('Product added!'); }
      load(); setShowForm(false); setEditing(null);
      setForm({ name:'', category:'Sofa Sets', price:'', originalPrice:'', description:'', stock:'', images:'', featured:false });
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed.'); }
  };

  const startEdit = p => {
    setEditing(p);
    setForm({ name:p.name, category:p.category, price:p.price, originalPrice:p.originalPrice||'', description:p.description, stock:p.stock, images:p.images?.join(', ')||'', featured:!!p.featured });
    setShowForm(true);
  };

  const remove = async id => {
    if (!window.confirm('Remove this product?')) return;
    await api.delete(`/products/${id}`);
    setProducts(ps => ps.filter(p => p._id !== id));
    toast.success('Product removed.');
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32 }}>
        <div className="playfair" style={{ fontSize:28, color:G.brown }}>Products</div>
        <button className="btn-gold" style={{ padding:'10px 24px', fontSize:12, borderRadius:1 }} onClick={() => { setEditing(null); setShowForm(s => !s); setForm({ name:'', category:'Sofa Sets', price:'', originalPrice:'', description:'', stock:'', images:'', featured:false }); }}>
          {showForm ? '× Cancel' : '+ Add Product'}
        </button>
      </div>

      {showForm && (
        <div style={{ background:G.card, border:`1px solid ${G.border}`, padding:28, borderRadius:2, marginBottom:32 }}>
          <div style={{ fontWeight:600, color:G.brown, marginBottom:20 }}>{editing ? 'Edit Product' : 'New Product'}</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
            <div><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>NAME *</div><input className="input" value={form.name} onChange={e => set('name',e.target.value)} /></div>
            <div><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>CATEGORY</div>
              <select className="input" value={form.category} onChange={e => set('category',e.target.value)}>
                {['Sofa Sets','Beds','Blinds','Dining','Accessories'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>PRICE (₹) *</div><input className="input" type="number" value={form.price} onChange={e => set('price',e.target.value)} /></div>
            <div><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>ORIGINAL PRICE (₹)</div><input className="input" type="number" value={form.originalPrice} onChange={e => set('originalPrice',e.target.value)} /></div>
            <div><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>STOCK</div><input className="input" type="number" value={form.stock} onChange={e => set('stock',e.target.value)} /></div>
            <div style={{ display:'flex', alignItems:'center', gap:10, paddingTop:20 }}>
              <input type="checkbox" id="feat" checked={form.featured} onChange={e => set('featured',e.target.checked)} />
              <label htmlFor="feat" style={{ fontSize:14 }}>Featured Product</label>
            </div>
          </div>
          <div style={{ marginBottom:16 }}><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>IMAGE URL(S) — comma separated</div><input className="input" value={form.images} onChange={e => set('images',e.target.value)} placeholder="https://images.unsplash.com/..." /></div>
          <div style={{ marginBottom:24 }}><div style={{ fontSize:11, color:G.textLight, marginBottom:6, letterSpacing:1 }}>DESCRIPTION</div><textarea className="input" rows={3} value={form.description} onChange={e => set('description',e.target.value)} style={{ resize:'vertical' }} /></div>
          <button className="btn-gold" style={{ padding:'12px 32px', fontSize:12, borderRadius:1 }} onClick={save}>Save Product</button>
        </div>
      )}

      {loading ? <Spinner /> : (
        <div style={{ background:G.card, border:`1px solid ${G.border}`, borderRadius:2, overflow:'hidden' }}>
          <table className="admin-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <img src={p.images?.[0]||'https://via.placeholder.com/44'} alt="" style={{ width:44, height:44, objectFit:'cover', borderRadius:2 }} />
                      <span style={{ fontWeight:500 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ color:G.textLight }}>{p.category}</td>
                  <td style={{ fontWeight:600, color:G.brown }}>{fmt(p.price)}</td>
                  <td><span style={{ color: p.stock<5 ? '#e53935' : '#2e7d32', fontWeight:600 }}>{p.stock}</span></td>
                  <td>⭐ {Number(p.ratings||0).toFixed(1)}</td>
                  <td>
                    <div style={{ display:'flex', gap:8 }}>
                      <button className="btn-outline" style={{ padding:'5px 12px', fontSize:11, borderRadius:1 }} onClick={() => startEdit(p)}>Edit</button>
                      <button style={{ padding:'5px 12px', fontSize:11, borderRadius:1, background:'none', border:'1px solid #e53935', color:'#e53935', cursor:'pointer' }} onClick={() => remove(p._id)}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Orders ────────────────────────────────────────────────────────────────────
function Orders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('');

  const load = () => {
    setLoading(true);
    const q = filter ? `?status=${filter}` : '';
    api.get(`/orders${q}`).then(r => setOrders(r.data.orders)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(load, [filter]);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    setOrders(os => os.map(o => o._id === id ? { ...o, status } : o));
    toast.success('Status updated!');
  };

  const S_COLOR = { Pending:'#f57f17', Confirmed:'#1565c0', Processing:'#6a1b9a', Shipped:'#2e7d32', Delivered:'#1b5e20', Cancelled:'#c62828' };
  const S_BG    = { Pending:'#fff8e1', Confirmed:'#e3f2fd', Processing:'#f3e5f5', Shipped:'#e8f5e9', Delivered:'#c8e6c9', Cancelled:'#fce4ec' };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32 }}>
        <div className="playfair" style={{ fontSize:28, color:G.brown }}>Orders</div>
        <select className="input" style={{ width:200 }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Orders</option>
          {['Pending','Confirmed','Processing','Shipped','Delivered','Cancelled'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      {loading ? <Spinner /> : orders.length === 0 ? (
        <div style={{ textAlign:'center', padding:'60px 0', color:G.textLight }}>No orders yet.</div>
      ) : (
        <div style={{ background:G.card, border:`1px solid ${G.border}`, borderRadius:2, overflow:'hidden' }}>
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th><th>Change Status</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily:'monospace', fontSize:12 }}>#{o._id.toString().slice(-8).toUpperCase()}</td>
                  <td><div style={{ fontSize:13, fontWeight:500 }}>{o.userName||o.shippingAddress?.name}</div><div style={{ fontSize:11, color:G.textMuted }}>{o.userEmail}</div></td>
                  <td style={{ fontWeight:700, color:G.brown }}>{fmt(o.totalPrice)}</td>
                  <td><div style={{ fontSize:11, textTransform:'uppercase', color:G.textLight }}>{o.paymentMethod}</div><div style={{ fontSize:11, color: o.isPaid ? 'green' : '#f57f17' }}>{o.isPaid ? '✅ Paid' : '⏳ Unpaid'}</div></td>
                  <td><span className="status-badge" style={{ background:S_BG[o.status]||'#eee', color:S_COLOR[o.status]||'#555' }}>{o.status}</span></td>
                  <td>
                    <select style={{ fontSize:11, padding:'4px 8px', border:`1px solid ${G.border}`, cursor:'pointer', background:'#fff', borderRadius:1 }} value={o.status} onChange={e => updateStatus(o._id, e.target.value)}>
                      {['Pending','Confirmed','Processing','Shipped','Delivered','Cancelled'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Users ─────────────────────────────────────────────────────────────────────
function Users() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  useEffect(() => {
    setLoading(true);
    const q = search ? `?search=${search}` : '';
    api.get(`/admin/users${q}`).then(r => setUsers(r.data.users)).catch(() => {}).finally(() => setLoading(false));
  }, [search]);

  const toggle = async id => {
    const r = await api.put(`/admin/users/${id}/toggle`);
    setUsers(us => us.map(u => u._id === id ? { ...u, isActive: r.data.user.isActive } : u));
    toast.success(r.data.message);
  };

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32 }}>
        <div className="playfair" style={{ fontSize:28, color:G.brown }}>Users</div>
        <input className="input" style={{ width:240 }} placeholder="Search users…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      {loading ? <Spinner /> : users.length === 0 ? (
        <div style={{ textAlign:'center', padding:'60px 0', color:G.textLight }}>No users registered yet.</div>
      ) : (
        <div style={{ background:G.card, border:`1px solid ${G.border}`, borderRadius:2, overflow:'hidden' }}>
          <table className="admin-table">
            <thead><tr><th>User</th><th>Email</th><th>Phone</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:36, height:36, borderRadius:'50%', background:G.gold, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:13 }}>{u.name[0].toUpperCase()}</div>
                      <span style={{ fontWeight:500 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ fontSize:13, color:G.textLight }}>{u.email}</td>
                  <td style={{ fontSize:13 }}>{u.phone||'—'}</td>
                  <td style={{ fontSize:12, color:G.textLight }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                  <td><span className="status-badge" style={{ background: u.isActive ? '#e8f5e9' : '#fce4ec', color: u.isActive ? '#2e7d32' : '#c62828' }}>{u.isActive ? 'Active' : 'Blocked'}</span></td>
                  <td><button style={{ fontSize:11, padding:'5px 12px', borderRadius:1, background:'none', border:`1px solid ${u.isActive ? '#e53935' : '#2e7d32'}`, color: u.isActive ? '#e53935' : '#2e7d32', cursor:'pointer' }} onClick={() => toggle(u._id)}>{u.isActive ? 'Block' : 'Activate'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Stock ─────────────────────────────────────────────────────────────────────
function Stock() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [dirty, setDirty]       = useState({});

  useEffect(() => { api.get('/products?limit=100').then(r => setProducts(r.data.products)).catch(() => {}).finally(() => setLoading(false)); }, []);

  const change = (id, delta) => {
    setProducts(ps => ps.map(p => p._id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p));
    setDirty(d => ({ ...d, [id]: true }));
  };

  const save = async p => {
    await api.patch(`/products/${p._id}/stock`, { stock: p.stock });
    setDirty(d => { const n = { ...d }; delete n[p._id]; return n; });
    toast.success(`Stock updated for ${p.name}!`);
  };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div className="playfair" style={{ fontSize: 28, color: G.brown }}>Stock Management</div>
        <div style={{ fontSize: 14, color: G.textLight, marginTop: 4 }}>Update inventory levels in real-time</div>
      </div>
      {loading ? <Spinner /> : (
        <div style={{ display: 'grid', gap: 12 }}>
          {products.map(p => (
            <div key={p._id} style={{ background: G.card, border: `1px solid ${dirty[p._id] ? G.gold : G.border}`, padding: '16px 20px', borderRadius: 2, display: 'flex', alignItems: 'center', gap: 16, transition: 'border .2s' }}>
              <img src={p.images?.[0]||'https://via.placeholder.com/56'} alt="" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 2, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: G.text, marginBottom: 2 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: G.textLight }}>{p.category} · {fmt(p.price)}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {p.stock < 5 && <span style={{ fontSize: 11, color: '#e53935', background: '#fff0f0', padding: '3px 8px', borderRadius: 20, fontWeight: 500 }}>⚠️ Low</span>}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <button onClick={() => change(p._id, -1)} style={{ width: 32, height: 32, background: G.beige, border: `1px solid ${G.border}`, cursor: 'pointer', fontSize: 18 }}>-</button>
                  <div style={{ width: 56, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${G.border}`, borderLeft: 'none', borderRight: 'none', fontWeight: 700, color: p.stock < 5 ? '#e53935' : G.brown, fontSize: 16 }}>{p.stock}</div>
                  <button onClick={() => change(p._id, 1)} style={{ width: 32, height: 32, background: G.beige, border: `1px solid ${G.border}`, cursor: 'pointer', fontSize: 18 }}>+</button>
                </div>
                <button className="btn-gold" style={{ padding: '8px 16px', fontSize: 11, borderRadius: 1, opacity: dirty[p._id] ? 1 : 0.4 }} onClick={() => save(p)} disabled={!dirty[p._id]}>Save</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────
export default function AdminPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/admin/login');
  }, [user, navigate]);

  return (
    <Routes>
      <Route path="login"     element={<AdminLogin />} />
      <Route path="dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
      <Route path="visitors"  element={<AdminLayout><Visitors /></AdminLayout>} />
      <Route path="products"  element={<AdminLayout><Products /></AdminLayout>} />
      <Route path="orders"    element={<AdminLayout><Orders /></AdminLayout>} />
      <Route path="users"     element={<AdminLayout><Users /></AdminLayout>} />
      <Route path="stock"     element={<AdminLayout><Stock /></AdminLayout>} />
      <Route path="*"         element={<AdminLogin />} />
    </Routes>
  );
}
