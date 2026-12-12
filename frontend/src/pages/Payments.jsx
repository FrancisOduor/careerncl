import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Payments() {
  const [items, setItems] = useState([])
  useEffect(() => { fetch('/api/v1/payment-features/').then(r=>r.json()).then(d=>setItems(d.results||d)) }, [])
  const [phone, setPhone] = useState('')
  const [feature, setFeature] = useState(items[0]?.slug || '')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const initiate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const t = localStorage.getItem('token')
      const r = await axios.post('/payments/initiate/', { feature, phone }, { headers: { Authorization: `Bearer ${t}` } })
      setMsg('Payment initiated. Check your phone for the M-Pesa prompt.')
    } catch (err) { setMsg('Payment failed to initiate') }
    setLoading(false)
  }
  return (
    <div className="container py-5">
      <h1 className="mb-4">Payments</h1>
      <div className="row g-3 mb-4">
        {items.map((p,i) => (
          <div className="col-md-4" key={i}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5>{p.name}</h5>
                <p className="text-muted small">{p.description}</p>
                <div className="h4 text-primary mb-3">KES {p.price}</div>
                <button className="btn btn-primary" onClick={()=>setFeature(p.slug)}>Select</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {feature && (
        <div className="card shadow-sm">
          <div className="card-body">
            <h5>Pay for {feature}</h5>
            <form onSubmit={initiate}>
              <div className="mb-3">
                <label className="form-label">M-Pesa phone number</label>
                <div className="input-group">
                  <span className="input-group-text">+254</span>
                  <input className="form-control" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="712 345 678" />
                </div>
              </div>
              <button className="btn btn-primary" disabled={loading}>{loading ? 'Initiating...' : 'Pay via M-Pesa'}</button>
            </form>
            {msg && <p className="mt-2 small">{msg}</p>}
          </div>
        </div>
      )}
    </div>
  )
}
