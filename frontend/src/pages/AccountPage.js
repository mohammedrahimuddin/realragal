import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Spinner, fmt } from '../components/Shared';

const STATUS_COLOR = { Pending:'#f57f17', Confirmed:'#1565c0', Processing:'#6a1b9a', Shipped:'#2e7d32', Delivered:'#1b5e20', Cancelled:'#c62828' };
const STATUS_BG    = { Pending:'#fff8e1', Confirmed:'#e3f2fd', Processing:'#f3e5f5', Shipped:'#e8f5e9', Delivered:'#c8e6c9', Cancelled:'#fce4ec' };

export default function AccountPage() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab]     = useState('profile');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm]   = useState({ name: user?.name||'', phone: user?.phone||'' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (tab==='orders') {
      setLoading(true);
      api.get('/orders/my').then(r => setOrders(r.data.orders)).catch(() => {}).finally(() => setLoading(false));
    }
  }, [tab]);

  const saveProfile = async e => {
    e.preventDefault(); setSaving(true);
    const result = await updateProfile(form);
    setSaving(false);
    if (result.success) toast.success('Profile updated!'); else toast.error(result.message);
  };

  if (!user) return null;

  return (
    <div style={{ maxWidth:900, margin:'0 auto', padding:'48px 24px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:40 }}>
        <div><div className="section-label">Welcome back</div><div className="playfair" style={{ fontSize:32, color:'#5C3D1E', marginTop:4 }}>{user.name}</div></div>
        <button className="btn-outline" style={{ padding:'10px 24px', fontSize:12, borderRadius:1 }} onClick={() => { logout(); navigate('/'); }}>Sign Out</button>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'220px 1fr', gap:32, alignItems:'start' }}>
        {/* Sidebar */}
        <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:24, borderRadius:2 }}>
          <div style={{ width:64, height:64, borderRadius:'50%', background:'#C9A96E', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:28, fontWeight:700, margin:'0 auto 16px' }}>{user.name[0].toUpperCase()}</div>
          <div style={{ textAlign:'center', marginBottom:24 }}>
            <div className="playfair" style={{ fontSize:18, color:'#5C3D1E' }}>{user.name}</div>
            <div style={{ fontSize:12, color:'#7A6555', marginTop:4 }}>{user.email}</div>
          </div>
          {[['profile','👤','My Profile'],['orders','📦','My Orders']].map(([t,ic,l]) => (
            <div key={t} onClick={() => setTab(t)} style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 0', borderTop:'1px solid #E8DDD0', cursor:'pointer', color: tab===t ? '#C9A96E' : '#2C1810', fontWeight: tab===t ? 600 : 400, fontSize:14 }}><span>{ic}</span>{l}</div>
          ))}
          <div onClick={() => navigate('/wishlist')} style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 0', borderTop:'1px solid #E8DDD0', cursor:'pointer', fontSize:14 }}><span>❤️</span>Wishlist</div>
        </div>
        {/* Content */}
        <div>
          {tab==='profile' && (
            <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:28, borderRadius:2 }}>
              <div className="playfair" style={{ fontSize:22, color:'#5C3D1E', marginBottom:24 }}>Profile Settings</div>
              <form onSubmit={saveProfile}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
                  <div><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>FULL NAME</div><input className="input" value={form.name} onChange={e => setForm(f => ({...f,name:e.target.value}))} /></div>
                  <div><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>PHONE</div><input className="input" value={form.phone} onChange={e => setForm(f => ({...f,phone:e.target.value}))} placeholder="+91 98765 43210" /></div>
                </div>
                <div style={{ marginBottom:20 }}><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>EMAIL (read-only)</div><input className="input" value={user.email} disabled style={{ background:'#F0E8D8', cursor:'not-allowed' }} /></div>
                <button type="submit" className="btn-gold" style={{ padding:'12px 32px', fontSize:12, borderRadius:1 }} disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
              </form>
            </div>
          )}
          {tab==='orders' && (
            <div>
              <div className="playfair" style={{ fontSize:22, color:'#5C3D1E', marginBottom:24 }}>Order History</div>
              {loading ? <Spinner /> : orders.length===0 ? (
                <div style={{ textAlign:'center', padding:'48px 0', color:'#7A6555' }}>
                  <div style={{ fontSize:40, marginBottom:12 }}>📦</div>
                  <div>No orders yet.</div>
                  <button className="btn-gold" style={{ padding:'10px 24px', fontSize:12, borderRadius:1, marginTop:16 }} onClick={() => navigate('/shop')}>Start Shopping</button>
                </div>
              ) : orders.map(o => (
                <div key={o._id} style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:20, marginBottom:16, borderRadius:2 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
                    <div><div style={{ fontWeight:600, color:'#5C3D1E', marginBottom:4, fontFamily:'monospace' }}>#{o._id.toString().slice(-8).toUpperCase()}</div><div style={{ fontSize:12, color:'#7A6555' }}>{new Date(o.createdAt).toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'})}</div></div>
                    <div style={{ textAlign:'right' }}>
                      <span className="status-badge" style={{ background: STATUS_BG[o.status]||'#f5f5f5', color: STATUS_COLOR[o.status]||'#666' }}>{o.status}</span>
                      <div style={{ fontWeight:700, color:'#5C3D1E', fontSize:16, marginTop:6 }}>{fmt(o.totalPrice)}</div>
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                    {o.orderItems?.map((item,i) => (
                      <div key={i} style={{ display:'flex', gap:8, alignItems:'center', background:'#F0E8D8', padding:'6px 10px', borderRadius:2 }}>
                        {item.image && <img src={item.image} alt={item.name} style={{ width:32, height:32, objectFit:'cover', borderRadius:1 }} />}
                        <span style={{ fontSize:12 }}>{item.name} × {item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:10, fontSize:12, color:'#7A6555' }}>Payment: <strong style={{ textTransform:'uppercase' }}>{o.paymentMethod}</strong> · {o.isPaid ? '✅ Paid' : '⏳ Pending'}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
