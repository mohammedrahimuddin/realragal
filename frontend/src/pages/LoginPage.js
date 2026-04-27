// LoginPage.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login, register, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  const submit = async e => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill all fields.'); return; }
    const result = mode==='login' ? await login(form.email, form.password) : await register(form);
    if (result.success) { toast.success(mode==='login' ? `Welcome back! 👑` : 'Account created! Welcome 👑'); navigate('/'); }
    else toast.error(result.message);
  };

  return (
    <div style={{ maxWidth:460, margin:'80px auto', padding:'0 24px' }}>
      <div style={{ textAlign:'center', marginBottom:40 }}>
        <div className="playfair" style={{ fontSize:32, color:'#5C3D1E' }}>Real Regal</div>
        <div className="divider" />
        <div className="cormorant" style={{ fontSize:20, color:'#7A6555' }}>Your luxury journey begins here</div>
      </div>
      <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:40, borderRadius:2 }}>
        <div style={{ display:'flex', marginBottom:32, borderBottom:'1px solid #E8DDD0' }}>
          {['login','register'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{ flex:1, padding:12, background:'none', border:'none', borderBottom:`2px solid ${mode===m ? '#C9A96E' : 'transparent'}`, cursor:'pointer', fontSize:12, fontFamily:"'Jost',sans-serif", fontWeight:500, color: mode===m ? '#C9A96E' : '#7A6555', textTransform:'uppercase', letterSpacing:1, marginBottom:-1 }}>{m==='login'?'Sign In':'Register'}</button>
          ))}
        </div>
        <form onSubmit={submit}>
          {mode==='register' && <div style={{ marginBottom:16 }}><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>FULL NAME</div><input className="input" value={form.name} onChange={e => set('name',e.target.value)} placeholder="Priya Sharma" /></div>}
          <div style={{ marginBottom:16 }}><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>EMAIL ADDRESS</div><input className="input" type="email" value={form.email} onChange={e => set('email',e.target.value)} placeholder="priya@example.com" /></div>
          <div style={{ marginBottom:28 }}><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>PASSWORD</div><input className="input" type="password" value={form.password} onChange={e => set('password',e.target.value)} placeholder="Min. 6 characters" /></div>
          <button type="submit" className="btn-gold" style={{ width:'100%', padding:15, fontSize:13, borderRadius:1, marginBottom:16 }} disabled={loading}>{loading ? 'Please wait…' : mode==='login' ? 'Sign In' : 'Create Account'}</button>
        </form>
        <div style={{ textAlign:'center', fontSize:13, color:'#7A6555' }}>
          {mode==='login' ? "Don't have an account? " : 'Already have an account? '}
          <span onClick={() => setMode(mode==='login'?'register':'login')} style={{ color:'#C9A96E', cursor:'pointer' }}>{mode==='login'?'Register':'Sign in'}</span>
        </div>
      </div>
    </div>
  );
}
export default LoginPage;
