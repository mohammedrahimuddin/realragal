export const fmt = n => `₹${Number(n).toLocaleString('en-IN')}`;

export function Stars({ rating = 0, size = 14 }) {
  return (
    <span style={{ display:'inline-flex', gap:2 }}>
      {[1,2,3,4,5].map(i => <span key={i} style={{ fontSize:size, color: i <= Math.round(rating) ? '#C9A96E' : '#E8DDD0' }}>★</span>)}
    </span>
  );
}

export function Spinner() { return <div className="spinner" />; }

export function Badge({ children, color = '#C9A96E', bg = '#fff8e1' }) {
  return <span className="status-badge" style={{ background: bg, color }}>{children}</span>;
}
