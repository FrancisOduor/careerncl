import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const [form, setForm] = useState({ full_name: '', phone_number: '', county: '', kcse_year: '' })
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    const t = localStorage.getItem('token')
    axios.get('/api/v1/auth/me/', { headers: { Authorization: `Bearer ${t}` } }).then(r => {
      setForm({ full_name: r.data.full_name || '', phone_number: r.data.phone_number || '', county: r.data.county || '', kcse_year: r.data.kcse_year || '' })
    }).catch(() => {})
  }, [])
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const t = localStorage.getItem('token')
      await axios.patch('/api/v1/auth/me/', form, { headers: { Authorization: `Bearer ${t}` } })
      setMsg('Saved')
    } catch (err) { setMsg('Save failed') }
    setLoading(false)
  }
  const initial = (user?.full_name || user?.email || '?').charAt(0).toUpperCase()
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1><i className="fas fa-user-circle me-2"></i>My Profile</h1>
          <p className="mb-0">Update your personal information and KCSE details.</p>
        </div>
      </div>
      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <form onSubmit={submit} noValidate>
              <div className="row g-4">
                <div className="col-md-3 text-center">
                  <div className="mb-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center mx-auto border border-4 border-success shadow-sm" style={{ width: 120, height: 120, background: '#1e3a8a' }}>
                      <span className="fw-bold text-white" style={{ fontSize: '2.5rem' }}>{initial}</span>
                    </div>
                  </div>
                </div>
                <div className="col-md-9">
                  <div className="card p-4">
                    <div className="mb-3">
                      <label className="form-label fw-bold small text-muted">Email Address</label>
                      <input type="email" className="form-control bg-light" value={user?.email || ''} readOnly />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-bold small">Full Name</label>
                      <input className="form-control" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} />
                    </div>
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label fw-bold small">Phone Number</label>
                        <input className="form-control" value={form.phone_number} onChange={e => setForm({ ...form, phone_number: e.target.value })} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-bold small">County</label>
                        <input className="form-control" value={form.county} onChange={e => setForm({ ...form, county: e.target.value })} />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="form-label fw-bold small">KCSE Year</label>
                      <input className="form-control" value={form.kcse_year} onChange={e => setForm({ ...form, kcse_year: e.target.value })} />
                      <div className="form-text">The year you sat your KCSE, used to show relevant cut-off data.</div>
                    </div>
                    <div className="d-flex gap-2">
                      <button type="submit" className="btn btn-success px-4 fw-bold" disabled={loading}>
                        <i className="fas fa-save me-1"></i>{loading ? 'Saving...' : 'Save Changes'}
                      </button>
                      <a href="/dashboard" className="btn btn-outline-secondary">Cancel</a>
                    </div>
                    {msg && <p className="mt-2 small">{msg}</p>}
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
