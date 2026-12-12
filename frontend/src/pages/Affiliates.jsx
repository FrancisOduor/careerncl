import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Affiliates() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const t = localStorage.getItem('token')
    axios.get('/api/v1/affiliates/', { headers: { Authorization: `Bearer ${t}` } }).then(r=>setItems(r.data.results||r.data)).catch(()=>{})
  }, [])
  return (
    <div className="container py-5">
      <h2 className="mb-3">Affiliates</h2>
      <div className="list-group">
        {items.map((a,i) => <div className="list-group-item" key={i}>{a.code || a.name}</div>)}
      </div>
      {items.length === 0 && <p className="text-muted text-center">No affiliate data.</p>}
    </div>
  )
}
