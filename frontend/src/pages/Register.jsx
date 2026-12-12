import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('/api/v1/auth/register/', { email, password })
      await login(email, password)
      navigate('/')
    } catch (err) { setMsg('Registration failed') }
    setLoading(false)
  }
  return (
    <div className="auth-page">
      <div className="auth-split">
        <div className="auth-panel-left" style={{'--auth-photo':"url('/images/photos/library-group-800.webp')"}}>
          <a href="/" className="auth-panel-logo text-decoration-none">
            <img src="/static/img/cn.jpeg" alt="CareerNext" height="40" style={{height:40,width:'auto'}} />
          </a>
          <div>
            <h2 className="auth-panel-title">Start your journey to the right course</h2>
            <p className="auth-panel-sub">Completely free for every KCSE student. Choose your course with confidence.</p>
          </div>
          <ul className="auth-panel-features">
            <li><div className="auth-feat-icon"><i className="fas fa-bolt"></i></div><span>Get your cluster points in 60 seconds, no maths needed</span></li>
            <li><div className="auth-feat-icon"><i className="fas fa-search"></i></div><span>Explore 5,000+ courses across all institution types</span></li>
            <li><div className="auth-feat-icon"><i className="fas fa-chart-line"></i></div><span>See which courses you qualify for and track your eligibility</span></li>
            <li><div className="auth-feat-icon"><i className="fas fa-user-friends"></i></div><span>Connect with mentors who studied your dream courses</span></li>
          </ul>
          <div className="auth-panel-badge">Quick to join · No spam, ever</div>
        </div>
        <div className="auth-panel-right">
          <h1>Create your account</h1>
          <p className="auth-panel-sub-text">Completely free for KCSE students. Choose your course with confidence</p>
          {msg && <div className="alert alert-danger py-2 px-3 mb-3" style={{fontSize:'0.82rem',borderRadius:8}}><i className="fas fa-exclamation-circle me-2"></i>{msg}</div>}
          <form onSubmit={submit} noValidate id="register-form">
            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" className="form-control" placeholder="you@example.com" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} autoFocus />
            </div>
            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-pw-wrap" style={{position:'relative'}}>
                <input id="password" type={showPw?'text':'password'} className="form-control" placeholder="Create a password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} />
                <button type="button" className="auth-pw-toggle" onClick={()=>setShowPw(!showPw)} aria-label="Show or hide password" style={{position:'absolute',right:8,top:'50%',transform:'translateY(-50%)',background:'none',border:'none'}}>
                  <i className={showPw?'far fa-eye-slash':'far fa-eye'}></i>
                </button>
              </div>
            </div>
            <button type="submit" className="btn-auth-submit" id="register-submit" disabled={loading}>
              <i className="fas fa-user-plus me-2"></i>{loading?'Creating account…':'Create Account'}
            </button>
          </form>
          <p className="auth-bottom-link">Already have an account? <a href="/login">Sign In</a></p>
        </div>
      </div>
    </div>
  )
}
