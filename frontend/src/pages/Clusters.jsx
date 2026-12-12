import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Clusters() {
  const [groups, setGroups] = useState([])
  useEffect(() => { fetch('/api/v1/clusters/').then(r=>r.json()).then(d=>setGroups(d.results||d)) }, [])

  return (
    <div>
      <div className="page-hero photo-hero text-center" style={{'--photo':'url(/images/photos/nursing-students.webp)','--photo-sm':'url(/images/photos/nursing-students-800.webp)'}}>
        <div className="container">
          <h1 className="mb-2"><i className="fas fa-layer-group me-2"></i>Degree Programme Clusters</h1>
          <p className="mb-0 opacity-75">Official KUCCPS cluster groupings for university degree programmes</p>
        </div>
      </div>
      <div className="container pb-5">
        {groups.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="fas fa-layer-group fa-3x mb-3 opacity-25"></i>
            <p className="fs-5">No clusters have been loaded yet.</p>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            {groups.map(g => (
              <div className="col" key={g.slug||g.number}>
                <div className="card h-100 border-0 shadow-sm cluster-card">
                  <div className="card-body p-3">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="cluster-num-badge">{g.number}</div>
                      <h6 className="mb-0 fw-bold lh-sm">{g.label}</h6>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <span className="small text-muted">
                        <i className="fas fa-book-open me-1"></i>
                        {g.total_courses} programme{g.total_courses !== 1 ? 's' : ''}
                      </span>
                      <Link to={`/clusters/${g.slug}`} className="btn btn-sm btn-primary px-3">
                        View <i className="fas fa-arrow-right ms-1"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`
        .cluster-num-badge { width:42px;height:42px;border-radius:50%;background:var(--primary-light,#2563eb);color:#fff;font-size:1.1rem;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0; }
        .cluster-card { border-radius:16px !important; transition: transform .2s, box-shadow .2s; }
        .cluster-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(30,58,138,.18) !important; }
      `}</style>
    </div>
  )
}
