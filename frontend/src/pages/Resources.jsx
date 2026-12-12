import { useEffect, useState } from 'react'

export default function Resources() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  useEffect(() => { fetch('/api/v1/resources/').then(r=>r.json()).then(d=>setItems(d.results||d)) }, [])
  const filtered = items.filter(r => (r.title||'').toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <div className="page-hero photo-hero" style={{'--photo':"url('/images/photos/students-reading.webp')",'--photo-sm':"url('/images/photos/students-reading-800.webp')"}}>
        <div className="container">
          <h1><i className="fas fa-book-open me-2"></i>Resources</h1>
          <p className="mb-0">Guides, handbooks, and tools to help you through the placement process.</p>
        </div>
      </div>
      <div className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-3">
            <div className="card p-3 mb-3">
              <h6 className="fw-bold mb-3"><i className="fas fa-search me-1 text-success"></i>Search</h6>
              <div className="input-group input-group-sm">
                <input type="text" className="form-control" placeholder="Search resources…" value={q} onChange={e=>setQ(e.target.value)} />
                <button className="btn btn-outline-success" type="button"><i className="fas fa-search"></i></button>
              </div>
            </div>
          </div>
          <div className="col-lg-9">
            <div className="row g-3">
              {filtered.map((r,i) => (
                <div className="col-md-6" key={i}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h5>{r.title}</h5>
                      <p className="text-muted small">{r.excerpt}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filtered.length === 0 && <p className="text-center text-muted mt-4">No resources found.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
