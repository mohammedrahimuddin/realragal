import { useState } from 'react';
import { toast } from 'react-toastify';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill all required fields.'); return; }
    toast.success("Message sent! We'll respond within 24 hours ✨");
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div className="section-label">Get in Touch</div>
        <div className="section-title" style={{ textAlign: 'center' }}>Contact Us</div>
        <div className="divider" />
        <div className="cormorant" style={{ fontSize: 18, color: '#7A6555' }}>We'd love to hear from you</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56 }}>
        {/* Form */}
        <form onSubmit={submit}>
          {[['name','Your Name *','Priya Sharma','text'],['email','Email Address *','priya@example.com','email'],['subject','Subject','Product Inquiry','text']].map(([k,l,ph,type]) => (
            <div key={k} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: '#7A6555', marginBottom: 6, letterSpacing: 1 }}>{l.toUpperCase()}</div>
              <input className="input" type={type} value={form[k]} onChange={e => set(k, e.target.value)} placeholder={ph} />
            </div>
          ))}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, color: '#7A6555', marginBottom: 6, letterSpacing: 1 }}>MESSAGE *</div>
            <textarea className="input" rows={5} value={form.message} onChange={e => set('message', e.target.value)} placeholder="Tell us how we can help…" style={{ resize: 'vertical' }} />
          </div>
          <button type="submit" className="btn-gold" style={{ padding: '14px 44px', fontSize: 13, borderRadius: 1 }}>Send Message</button>
        </form>

        {/* Info */}
        <div>
          {[
            ['📍', 'Visit Our Showroom', '12 Luxury Lane, Bandra West\nMumbai – 400050, Maharashtra'],
            ['📞', 'Call Us',           '+91 98765 43210\nMon–Sat: 10am – 7pm'],
            ['✉️', 'Email Us',          'hello@realregal.com\nsupport@realregal.com'],
          ].map(([ic, label, val]) => (
            <div key={label} style={{ display: 'flex', gap: 20, marginBottom: 36 }}>
              <div style={{ width: 52, height: 52, background: '#F0E8D8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{ic}</div>
              <div>
                <div style={{ fontWeight: 600, color: '#5C3D1E', marginBottom: 6 }}>{label}</div>
                <div style={{ fontSize: 14, color: '#7A6555', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{val}</div>
              </div>
            </div>
          ))}
          <div style={{ background: '#F0E8D8', borderRadius: 2, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, border: '1px solid #E8DDD0' }}>
            <span style={{ fontSize: 40 }}>🗺️</span>
            <div style={{ fontSize: 13, color: '#7A6555' }}>12 Luxury Lane, Bandra West, Mumbai</div>
            <button className="btn-gold" style={{ padding: '8px 20px', fontSize: 11, borderRadius: 1 }} onClick={() => window.open('https://maps.google.com/?q=Bandra+West+Mumbai', '_blank')}>Open in Maps</button>
          </div>
        </div>
      </div>
    </div>
  );
}
