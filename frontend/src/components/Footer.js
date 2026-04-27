import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer style={{ background:'#1A1209', color:'#D9C9A8', padding:'60px 0 0' }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:48, marginBottom:48 }}>
          <div>
            <div className="playfair" style={{ fontSize:24, color:'#C9A96E', marginBottom:4 }}>REAL REGAL</div>
            <div style={{ fontSize:9, letterSpacing:5, color:'#C9A96E', marginBottom:16, textTransform:'uppercase' }}>Furnishing</div>
            <div className="cormorant" style={{ fontSize:16, lineHeight:1.8, color:'#aaa', fontWeight:300 }}>Crafting extraordinary spaces with timeless furniture that transforms houses into homes of distinction.</div>
          </div>
          {[
            ['Categories', [['Sofa Sets','/shop?category=Sofa+Sets'],['Beds','/shop?category=Beds'],['Blinds','/shop?category=Blinds'],['Dining','/shop?category=Dining']]],
            ['Quick Links', [['Home','/'],['Shop','/shop'],['Contact','/contact'],['My Account','/account']]],
            ['Support',     [['Privacy Policy','#'],['Terms & Conditions','#'],['Return Policy','#'],['Shipping Info','#']]],
          ].map(([title, links]) => (
            <div key={title}>
              <div style={{ fontSize:11, letterSpacing:2.5, textTransform:'uppercase', color:'#C9A96E', marginBottom:20, fontWeight:600 }}>{title}</div>
              {links.map(([l, href]) => (
                <Link key={l} to={href} style={{ display:'block', fontSize:14, color:'#999', marginBottom:10, textDecoration:'none', transition:'color .2s' }}
                  onMouseEnter={e => e.target.style.color = '#C9A96E'} onMouseLeave={e => e.target.style.color = '#999'}>{l}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:'1px solid rgba(255,255,255,.08)', padding:'20px 0', display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div style={{ fontSize:13, color:'#666' }}>© 2025 Real Regal Furnishing. All rights reserved.</div>
          <div style={{ fontSize:13, color:'#666' }}>Crafted with ❤️ for luxury living</div>
        </div>
      </div>
    </footer>
  );
}
