import { useEffect, useState } from 'react'
import axios from 'axios'

export default function SavedCourses() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const t = localStorage.getItem('token')
    axios.get('/api/v1/saved-courses/', { headers: { Authorization: `Bearer ${t}` } }).then(r=>setItems(r.data.results||r.data)).catch(()=>{})
  }, [])
  return (
    <div>
      <div className="page-hero" style={{padding:'1.5rem 0'}}>
        <div className="container">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <div>
              <h1 className="mb-0 fs-4"><i className="fas fa-bookmark me-2"></i>My Watchlist</h1>
              <p className="mb-0 opacity-75 small">Courses you've saved, ready to review anytime.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-4" style={{maxWidth:900}}>
        {items.length === 0 ? (
          <p className="text-center text-muted mt-4">No saved courses yet.</p>
        ) : (
          <>
            <p className="text-muted small mb-3"><strong>{items.length}</strong> saved course{items.length !== 1 ? 's' : ''}</p>
            <div className="d-flex flex-column gap-3">
              {items.map((sc,i) => (
                <div className="watchlist-card d-flex align-items-center gap-3 p-3 rounded-3" key={i} style={{background:'#fff',border:'1.5px solid #e2e8f0',borderRadius:12,boxShadow:'0 1px 4px rgba(0,0,0,0.05)'}}>
                  <div className="flex-shrink-0 d-flex align-items-center justify-content-center rounded-2 fw-bold" style={{width:42,height:42,background:'#eef2ff',color:'#4f46e5',fontSize:'0.85rem'}}>
                    {sc.course?.cluster?.kuccps_number || '?'}
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold">{sc.course?.name || sc.name}</div>
                    <div className="small text-muted">{sc.course?.institution}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
