// CartPage.js
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fmt } from '../components/Shared';

export function CartPage() {
  const { items, totalPrice, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();
  const shipping = totalPrice > 50000 ? 0 : 999;
  const tax = Math.round(totalPrice * 0.18);
  const grand = totalPrice + shipping + tax;

  return (
    <div style={{ maxWidth:1000, margin:'0 auto', padding:'48px 24px' }}>
      <div className="playfair" style={{ fontSize:36, color:'#5C3D1E', marginBottom:8 }}>Shopping Cart</div>
      <div className="divider" style={{ margin:'12px 0 40px' }} />
      {items.length === 0 ? (
        <div style={{ textAlign:'center', padding:'80px 0' }}>
          <div style={{ fontSize:64, marginBottom:16 }}>🛍</div>
          <div className="playfair" style={{ fontSize:28, color:'#5C3D1E', marginBottom:8 }}>Your cart is empty</div>
          <div style={{ color:'#7A6555', marginBottom:32 }}>Discover our luxury collection</div>
          <button className="btn-gold" style={{ padding:'14px 40px', fontSize:13, borderRadius:1 }} onClick={() => navigate('/shop')}>Continue Shopping</button>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:40, alignItems:'start' }}>
          <div>
            {items.map(item => (
              <div key={item._id} style={{ display:'flex', gap:20, padding:'20px 0', borderBottom:'1px solid #E8DDD0' }}>
                <img src={item.image || 'https://via.placeholder.com/110'} alt={item.name} style={{ width:110, height:110, objectFit:'cover', borderRadius:2, flexShrink:0, cursor:'pointer' }} onClick={() => navigate(`/product/${item.productId}`)} />
                <div style={{ flex:1 }}>
                  <div className="playfair" style={{ fontSize:18, cursor:'pointer', marginBottom:6 }} onClick={() => navigate(`/product/${item.productId}`)}>{item.name}</div>
                  <div style={{ fontSize:18, fontWeight:700, color:'#5C3D1E', marginBottom:12 }}>{fmt(item.price)}</div>
                  <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <div style={{ display:'flex' }}>
                      <button onClick={() => updateQty(item.productId, item.quantity-1)} style={{ width:32, height:32, background:'#F0E8D8', border:'1px solid #E8DDD0', cursor:'pointer' }}>-</button>
                      <div style={{ width:44, height:32, display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #E8DDD0', borderLeft:'none', borderRight:'none', fontWeight:600 }}>{item.quantity}</div>
                      <button onClick={() => updateQty(item.productId, item.quantity+1)} style={{ width:32, height:32, background:'#F0E8D8', border:'1px solid #E8DDD0', cursor:'pointer' }}>+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.productId)} style={{ background:'none', border:'none', cursor:'pointer', color:'#B8A898', fontSize:13 }}>Remove ×</button>
                  </div>
                </div>
                <div style={{ fontWeight:700, color:'#5C3D1E', whiteSpace:'nowrap' }}>{fmt(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>
          <div style={{ background:'#FFFDF8', border:'1px solid #E8DDD0', padding:28, borderRadius:2, position:'sticky', top:80 }}>
            <div className="playfair" style={{ fontSize:22, color:'#5C3D1E', marginBottom:24 }}>Order Summary</div>
            {[['Subtotal', fmt(totalPrice)], ['Shipping', shipping===0?'Free':fmt(shipping)], ['GST (18%)', fmt(tax)]].map(([l,v]) => (
              <div key={l} style={{ display:'flex', justifyContent:'space-between', marginBottom:14, fontSize:14, color:'#7A6555' }}><span>{l}</span><span style={{ color:'#2C1810', fontWeight:500 }}>{v}</span></div>
            ))}
            {shipping===0 && <div style={{ fontSize:12, color:'green', marginBottom:8 }}>✓ Free shipping unlocked!</div>}
            <div style={{ borderTop:'1px solid #E8DDD0', paddingTop:16, marginTop:8, display:'flex', justifyContent:'space-between', fontWeight:700, fontSize:18, color:'#5C3D1E', marginBottom:24 }}><span>Total</span><span>{fmt(grand)}</span></div>
            <button className="btn-gold" style={{ width:'100%', padding:16, fontSize:13, borderRadius:1 }} onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
            <button className="btn-outline" style={{ width:'100%', padding:12, fontSize:12, borderRadius:1, marginTop:12 }} onClick={() => navigate('/shop')}>Continue Shopping</button>
          </div>
        </div>
      )}
    </div>
  );
}
export default CartPage;
