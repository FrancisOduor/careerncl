import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Shortlist() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const t = localStorage.getItem('token')
    axios.get('/api/v1/shortlist/', { headers: { Authorization: `Bearer ${t}` } }).then(r=>setItems(r.data.results||r.data)).catch(()=>{})
  }, [])
  return (
    <div>
      <div className="sl-hero" style={{background:'#0f172a',padding:'2rem 0 1.5rem'}}>
        <div className="container">
          <h1 className="text-white fw-bold">My Course Shortlist</h1>
          <p className="text-white-50 mb-0">Track and compare your shortlisted courses</p>
        </div>
      </div>
      <div className="container py-4">
        {items.length === 0 ? (
          <p className="text-center text-muted mt-4">Your shortlist is empty.</p>
        ) : (
          <div className="row g-3">
            {items.map((c,i) => (
              <div className="col-md-4" key={i}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">{c.course?.name || c.name}</h5>
                    <p className="text-muted small mb-0">{c.course?.institution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
