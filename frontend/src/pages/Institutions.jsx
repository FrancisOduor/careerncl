import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Institutions() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  useEffect(() => { fetch('/api/v1/institutions/').then(r=>r.json()).then(d=>setItems(d.results||d)) }, [])
  const filtered = items.filter(i => (i.name||'').toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1>Institutions</h1>
        <p className="text-muted">Universities, KMTCs, TVETs & TTCs</p>
      </div>
      <div className="mb-3" style={{maxWidth:400,margin:'0 auto'}}>
        <input className="form-control" placeholder="Search institutions..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div className="row g-3">
        {filtered.map(i => (
          <div className="col-md-4" key={i.slug}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{i.name}</h5>
                <p className="text-muted small mb-2">{i.type} · {i.location}</p>
                <Link to={`/institutions/${i.slug}`} className="btn btn-sm btn-primary">View Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
