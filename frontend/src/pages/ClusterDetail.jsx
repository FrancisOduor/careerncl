import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ClusterDetail() {
  const { slug } = useParams()
  const [cluster, setCluster] = useState(null)
  const [courses, setCourses] = useState([])
  const [q, setQ] = useState('')
  useEffect(() => {
    fetch(`/api/v1/clusters/${slug}/`).then(r=>r.json()).then(d=>{ setCluster(d.cluster||d); setCourses(d.courses||[]) })
  }, [slug])

  const requirements = cluster?.requirements || []
  const subjectGroups = cluster?.subject_groups || []
  const filtered = courses.filter(c => (c.name||'').toLowerCase().includes(q.toLowerCase()))

  if (!cluster) return <div className="container py-5 text-center">Loading...</div>

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0" style={{'--bs-breadcrumb-divider-color':'rgba(255,255,255,.5)'}}>
              <li className="breadcrumb-item"><Link to="/clusters" className="text-white-50 text-decoration-none">Clusters</Link></li>
              {cluster.main_label && <li className="breadcrumb-item text-white-50">{cluster.main_label}</li>}
              <li className="breadcrumb-item active text-white">{cluster.name}</li>
            </ol>
          </nav>
          <div className="d-flex align-items-center gap-3">
            <div className="cluster-num-badge-lg">{cluster.main_num || cluster.number}</div>
            <div>
              <h1 className="mb-1 fw-bold">{cluster.name}</h1>
              {cluster.main_label && <p className="mb-0 opacity-75">{cluster.main_label}</p>}
            </div>
          </div>
        </div>
      </div>
      <div className="container pb-5">
        <div className="row g-3 mb-4">
          <div className="col-auto">
            <div className="stat-chip"><i className="fas fa-book-open me-2 text-primary"></i><strong>{courses.length}</strong> programme{courses.length !== 1 ? 's' : ''}</div>
          </div>
          {subjectGroups.length > 0 && (
            <div className="col-auto">
              <div className="stat-chip"><i className="fas fa-list-check me-2 text-success"></i><strong>{subjectGroups.length}</strong> subject group{subjectGroups.length !== 1 ? 's' : ''}</div>
            </div>
          )}
        </div>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center py-3 px-4">
                <h5 className="mb-0 fw-bold"><i className="fas fa-graduation-cap me-2 text-primary"></i>Programmes</h5>
                {courses.length > 0 && (
                  <input type="text" className="form-control form-control-sm w-auto" placeholder="Search..." style={{minWidth:180}} value={q} onChange={e=>setQ(e.target.value)} />
                )}
              </div>
              <div className="card-body p-0">
                {courses.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <i className="fas fa-inbox fa-2x mb-3 opacity-25"></i>
                    <p className="mb-0">No programmes linked to this cluster yet.</p>
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="text-center py-4 text-muted"><i className="fas fa-search me-2"></i>No programmes match your search.</div>
                ) : (
                  <ul className="list-group list-group-flush">
                    {filtered.map((c,i) => (
                      <li className="list-group-item px-4 py-3 d-flex justify-content-between align-items-center course-item" key={i}>
                        <div>
                          <Link to={`/courses/${c.slug}`} className="fw-semibold text-dark text-decoration-none course-name">{c.name}</Link>
                          <span className="badge bg-light text-muted ms-2 small">{c.course_type}</span>
                        </div>
                        <Link to={`/courses/${c.slug}`} className="btn btn-sm btn-outline-primary ms-3 flex-shrink-0">Details</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            {requirements.length > 0 && (
              <div className="card border-0 shadow-sm mb-3">
                <div className="card-header bg-white border-bottom py-3 px-4">
                  <h6 className="mb-0 fw-bold"><i className="fas fa-clipboard-check me-2 text-warning"></i>Minimum Subject Requirements</h6>
                </div>
                <div className="card-body p-3">
                  <p className="small text-muted mb-2">Minimum grade in each subject below:</p>
                  <div className="d-flex flex-column gap-2">
                    {requirements.map((req,i) => (
                      <div className="req-badge d-flex align-items-start gap-2" key={i}>
                        <i className="fas fa-check-circle text-success mt-1 flex-shrink-0" style={{fontSize:'.75rem'}}></i>
                        <span className="small fw-semibold">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {subjectGroups.length > 0 && (
              <div className="card border-0 shadow-sm mb-3">
                <div className="card-header bg-white border-bottom py-3 px-4">
                  <h6 className="mb-0 fw-bold"><i className="fas fa-layer-group me-2 text-info"></i>Subject Groups</h6>
                </div>
                <div className="card-body p-3">
                  {subjectGroups.map((g,i) => (
                    <div className="mb-3" key={i}>
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="small fw-semibold">{g.name}</span>
                        <span className={`badge small ${g.required ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>{g.required ? 'Required' : 'Optional'}</span>
                      </div>
                      <div className="d-flex flex-wrap gap-1">
                        {(g.subjects||[]).map((s,j) => <span className="badge bg-light text-muted border" key={j}>{s.name||s}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <Link to="/clusters" className="btn btn-outline-secondary w-100">
              <i className="fas fa-arrow-left me-2"></i>All Clusters
            </Link>
          </div>
        </div>
      </div>
      <style>{`
        .cluster-num-badge-lg { width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.5);color:#fff;font-size:1.4rem;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0; }
        .stat-chip { background:var(--white,#fff);border:1px solid var(--border,#e5e4e7);border-radius:999px;padding:6px 16px;font-size:.875rem;display:inline-flex;align-items:center;box-shadow:0 1px 4px rgba(0,0,0,.08); }
        .course-item { transition: background .15s; }
        .course-item:hover { background: #f8faff; }
      `}</style>
    </div>
  )
}
