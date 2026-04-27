import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { fmt } from '../components/Shared';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name||'', email: user?.email||'', phone:'', address:'', city:'', state:'', pincode:'' });
  const [payment, setPayment] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const [orderId, setOrderId] = useState('');

  const shipping = totalPrice > 50000 ? 0 : 999;
  const tax = Math.round(totalPrice * 0.18);
  const grand = totalPrice + shipping + tax;
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const required = ['name','email','phone','address','city','pincode'];
  const valid = required.every(k => form[k].trim());

  const place = async () => {
    if (!valid) { toast.error('Please fill all required fields.'); return; }
    setPlacing(true);
    try {
      const res = await api.post('/orders', {
        orderItems: items.map(i => ({ product: i.productId, name: i.name, image: i.image, price: i.price, quantity: i.quantity })),
        shippingAddress: { name:form.name, phone:form.phone, address:form.address, city:form.city, state:form.state, pincode:form.pincode },
        paymentMethod: payment,
        itemsPrice: totalPrice, shippingPrice: shipping, taxPrice: tax, totalPrice: grand,
      });
      setOrderId(res.data.order._id);
      if (payment !== 'cod') await api.put(`/orders/${res.data.order._id}/pay`, { id:`PAY_${Date.now()}`, status:'COMPLETED' });
      await clearCart();
      setDone(true);
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to place order.'); }
    finally { setPlacing(false); }
  };

  if (done) return (
    <div style={{ maxWidth:600, margin:'80px auto', padding:'0 24px', textAlign:'center' }}>
      <div style={{ fontSize:64, marginBottom:24 }}>🎉</div>
      <div className="playfair" style={{ fontSize:36, color:'#5C3D1E', marginBottom:12 }}>Order Confirmed!</div>
      <div style={{ color:'#7A6555', fontSize:16, lineHeight:1.7, marginBottom:12 }}>Your luxurious furniture will be delivered in 7–14 business days.</div>
      <div style={{ fontSize:13, color:'#B8A898', marginBottom:32 }}>Order ID: <strong style={{ color:'#5C3D1E', fontFamily:'monospace' }}>#{orderId.slice(-8).toUpperCase()}</strong></div>
      <button className="btn-gold" style={{ padding:'14px 40px', fontSize:13, borderRadius:1 }} onClick={() => navigate('/account')}>View My Orders</button>
    </div>
  );

  return (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'48px 24px' }}>
      <div className="playfair" style={{ fontSize:36, color:'#5C3D1E', marginBottom:40 }}>Checkout</div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:48, alignItems:'start' }}>
        <div>
          {/* Shipping */}
          <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:28, marginBottom:24, borderRadius:2 }}>
            <div style={{ fontWeight:600, fontSize:13, color:'#5C3D1E', marginBottom:20, letterSpacing:1, textTransform:'uppercase' }}>Shipping Information</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:16 }}>
              {[['name','Full Name','Priya Sharma'],['email','Email','priya@example.com'],['phone','Phone','+91 98765 43210'],['city','City','Mumbai']].map(([k,l,ph]) => (
                <div key={k}><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>{l.toUpperCase()}</div><input className="input" value={form[k]} onChange={e => set(k,e.target.value)} placeholder={ph} /></div>
              ))}
            </div>
            <div style={{ marginBottom:16 }}><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>ADDRESS *</div><input className="input" value={form.address} onChange={e => set('address',e.target.value)} placeholder="123 Marine Drive, Flat 4B" /></div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              <div><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>STATE</div><input className="input" value={form.state} onChange={e => set('state',e.target.value)} placeholder="Maharashtra" /></div>
              <div><div style={{ fontSize:11, color:'#7A6555', marginBottom:6, letterSpacing:1 }}>PINCODE *</div><input className="input" value={form.pincode} onChange={e => set('pincode',e.target.value)} placeholder="400001" /></div>
            </div>
          </div>
          {/* Payment */}
          <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:28, borderRadius:2 }}>
            <div style={{ fontWeight:600, fontSize:13, color:'#5C3D1E', marginBottom:20, letterSpacing:1, textTransform:'uppercase' }}>Payment Method</div>
            {[['cod','💵','Cash on Delivery','Pay when delivered'],['upi','📱','UPI Payment','Google Pay, PhonePe, Paytm'],['card','💳','Credit / Debit Card','Visa, Mastercard, RuPay'],['razorpay','⚡','Razorpay','All payment methods']].map(([v,ic,l,sub]) => (
              <div key={v} onClick={() => setPayment(v)} style={{ display:'flex', alignItems:'center', gap:16, padding:'14px 16px', marginBottom:10, cursor:'pointer', border:`1.5px solid ${payment===v ? '#C9A96E' : '#E8DDD0'}`, background: payment===v ? 'rgba(201,169,110,.06)' : 'transparent', borderRadius:2, transition:'all .2s' }}>
                <div style={{ width:18, height:18, borderRadius:'50%', border:`2px solid ${payment===v ? '#C9A96E' : '#E8DDD0'}`, display:'flex', alignItems:'center', justifyContent:'center' }}>{payment===v && <div style={{ width:8, height:8, borderRadius:'50%', background:'#C9A96E' }} />}</div>
                <span style={{ fontSize:20 }}>{ic}</span>
                <div><div style={{ fontWeight:500, fontSize:14 }}>{l}</div><div style={{ fontSize:12, color:'#7A6555' }}>{sub}</div></div>
              </div>
            ))}
            {payment==='card' && <div style={{ marginTop:16, display:'grid', gap:12 }}><input className="input" placeholder="Card Number" /><div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}><input className="input" placeholder="MM/YY" /><input className="input" placeholder="CVV" /></div></div>}
            {payment==='upi' && <div style={{ marginTop:16 }}><input className="input" placeholder="Enter UPI ID (e.g. name@upi)" /></div>}
          </div>
        </div>
        {/* Summary */}
        <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:28, borderRadius:2, position:'sticky', top:80 }}>
          <div className="playfair" style={{ fontSize:22, color:'#5C3D1E', marginBottom:20 }}>Order Summary</div>
          {items.map(item => (
            <div key={item._id} style={{ display:'flex', gap:12, marginBottom:16, alignItems:'center' }}>
              <img src={item.image||'https://via.placeholder.com/56'} alt={item.name} style={{ width:56, height:56, objectFit:'cover', borderRadius:2 }} />
              <div style={{ flex:1 }}><div style={{ fontSize:13, fontWeight:500 }}>{item.name}</div><div style={{ fontSize:12, color:'#7A6555' }}>Qty: {item.quantity}</div></div>
              <div style={{ fontWeight:600, color:'#5C3D1E', fontSize:14 }}>{fmt(item.price * item.quantity)}</div>
            </div>
          ))}
          <div style={{ borderTop:'1px solid #E8DDD0', paddingTop:16, marginTop:8 }}>
            {[['Subtotal',fmt(totalPrice)],['Shipping',shipping===0?'Free':fmt(shipping)],['GST 18%',fmt(tax)]].map(([l,v]) => (
              <div key={l} style={{ display:'flex', justifyContent:'space-between', marginBottom:10, fontSize:14, color:'#7A6555' }}><span>{l}</span><span style={{ color:'#2C1810' }}>{v}</span></div>
            ))}
            <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700, fontSize:18, color:'#5C3D1E', marginTop:12, paddingTop:12, borderTop:'1px solid #E8DDD0' }}><span>Total</span><span>{fmt(grand)}</span></div>
          </div>
          <button className="btn-gold" style={{ width:'100%', padding:16, fontSize:13, borderRadius:1, marginTop:24 }} onClick={place} disabled={placing}>{placing ? 'Placing Order…' : `${payment==='cod'?'Place Order':'Pay Now'} — ${fmt(grand)}`}</button>
          <div style={{ fontSize:11, color:'#B8A898', textAlign:'center', marginTop:12 }}>🔒 Secure 256-bit SSL encrypted checkout</div>
        </div>
      </div>
    </div>
  );
}
