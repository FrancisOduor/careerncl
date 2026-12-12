import { useEffect, useState } from 'react'

export default function SuccessStories() {
  const [items, setItems] = useState([])
  useEffect(() => { fetch('/api/v1/success-stories/').then(r=>r.json()).then(d=>setItems(d.results||d)) }, [])
  return (
    <div>
      <div className="page-hero photo-hero text-center" style={{'--photo':"url('/images/photos/graduation.webp')"}}>
        <div className="container">
          <h1><i className="fas fa-trophy me-2"></i>Success Stories</h1>
          <p className="mb-0 opacity-75">Students who found their path through CareerNext</p>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-3">
          {items.map((s,i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{width:40,height:40,fontWeight:800}}>{(s.name||'?').charAt(0)}</div>
                    <div>
                      <h6 className="mb-0">{s.name}</h6>
                      <small className="text-muted">{s.county}</small>
                    </div>
                  </div>
                  <blockquote className="mt-2 small fst-italic">"{s.quote}"</blockquote>
                  <div className="small fw-bold mt-2">{s.course_name}</div>
                  <div className="small text-muted">{s.institution}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length === 0 && <p className="text-center text-muted mt-4">No stories yet.</p>}
      </div>
    </div>
  )
}
