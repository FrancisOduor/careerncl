import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Courses() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  useEffect(() => { fetch('/api/v1/courses/').then(r=>r.json()).then(d=>setItems(d.results||d)) }, [])
  const filtered = items.filter(c => (c.name||'').toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <style>{`
        .ct-hero { background:#0f172a; padding:3rem 0 4rem; position:relative; overflow:hidden; }
        .ct-hero-eyebrow { display:inline-flex; align-items:center; gap:0.4rem; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); color:rgba(255,255,255,0.9); border-radius:999px; padding:5px 16px; font-size:0.76rem; font-weight:700; letter-spacing:0.04em; margin-bottom:1.1rem; }
        .ct-hero h1 { font-size:clamp(1.85rem,5vw,2.75rem); font-weight:900; color:#fff; line-height:1.12; letter-spacing:-0.5px; margin-bottom:0.65rem; }
        .ct-hero-sub { color:rgba(255,255,255,0.7); font-size:0.97rem; max-width:440px; margin:0 auto 1.75rem; line-height:1.6; }
        .ct-search { max-width:480px; margin:0 auto 1.5rem; display:flex; align-items:center; background:rgba(255,255,255,0.95); border-radius:14px; overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,0.3); }
        .ct-search-icon { padding:0 0.9rem 0 1.1rem; color:#64748b; font-size:1rem; flex-shrink:0; }
        .ct-search input { flex:1; border:none; outline:none; background:transparent; font-size:0.92rem; font-weight:500; color:#1e293b; padding:0.78rem 0; min-width:0; }
      `}</style>
      <div className="ct-hero text-center">
        <div className="container">
          <div className="ct-hero-eyebrow"><i className="fas fa-graduation-cap me-1"></i>Browse Courses</div>
          <h1>Find Your Course</h1>
          <p className="ct-hero-sub">Thousands of Kenyan courses in one place. Filter by your cluster points.</p>
          <div className="ct-search">
            <i className="fas fa-search ct-search-icon"></i>
            <input type="text" placeholder="Search courses..." value={q} onChange={e=>setQ(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-3">
          {filtered.map(c => (
            <div className="col-md-4" key={c.slug}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{c.name}</h5>
                  <p className="text-muted small mb-2">{c.institution} · {c.type}</p>
                  <Link to={`/courses/${c.slug}`} className="btn btn-sm btn-primary">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-muted mt-4">No courses found.</p>}
      </div>
    </div>
  )
}
