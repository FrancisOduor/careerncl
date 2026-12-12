import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Notifications() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const t = localStorage.getItem('token')
    axios.get('/api/v1/notifications/', { headers: { Authorization: `Bearer ${t}` } }).then(r=>setItems(r.data.results||r.data)).catch(()=>{})
  }, [])
  return (
    <div className="container py-5">
      <h2 className="mb-3"><i className="fas fa-bell me-2"></i>Notifications</h2>
      <div className="list-group">
        {items.map((n,i) => (
          <div className="list-group-item" key={i}>
            <div className="fw-semibold">{n.title}</div>
            <div className="small text-muted">{n.message}</div>
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="text-muted text-center mt-4">No notifications.</p>}
    </div>
  )
}
