import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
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
      await login(email, password)
      navigate('/')
    } catch (err) { setMsg('Login failed') }
    setLoading(false)
  }
  return (
    <div className="auth-page">
      <div className="auth-split">
        <div className="auth-panel-left" style={{'--auth-photo':"url('/images/photos/cafe-chat-800.webp')"}}>
          <a href="/" className="auth-panel-logo text-decoration-none">
            <img src="/static/img/cn.jpeg" alt="CareerNext" height="40" style={{height:40,width:'auto'}} />
          </a>
          <div>
            <h2 className="auth-panel-title">Welcome back to your future</h2>
            <p className="auth-panel-sub">Completely free for every KCSE student. Pick up your KUCCPS placement planning right where you left off.</p>
          </div>
          <ul className="auth-panel-features">
            <li><div className="auth-feat-icon"><i className="fas fa-calculator"></i></div><span>Instant cluster point calculation for all 18 KUCCPS clusters</span></li>
            <li><div className="auth-feat-icon"><i className="fas fa-graduation-cap"></i></div><span>Find courses at 60+ universities, KMTCs, TVETs & TTCs</span></li>
            <li><div className="auth-feat-icon"><i className="fas fa-brain"></i></div><span>AI career advisor matching your grades to ideal careers</span></li>
            <li><div className="auth-feat-icon"><i className="fas fa-bookmark"></i></div><span>Save courses and get cut-off alerts for your combinations</span></li>
          </ul>
          <div className="auth-panel-badge">Completely free for KCSE students · Built for KUCCPS placement</div>
        </div>
        <div className="auth-panel-right">
          <h1>Welcome back</h1>
          <p className="auth-panel-sub-text">Login to continue your career journey</p>
          {msg && <div className="alert alert-danger py-2 px-3 mb-3" style={{fontSize:'0.82rem',borderRadius:8}}><i className="fas fa-exclamation-circle me-2"></i>{msg}</div>}
          <form onSubmit={submit} noValidate id="login-form">
            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" className="form-control" placeholder="you@example.com" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} autoFocus />
            </div>
            <div className="auth-field">
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'0.3rem'}}>
                <label htmlFor="password" style={{marginBottom:0}}>Password</label>
                <a href="/password-reset" style={{fontSize:'0.76rem',color:'#1a63d6',fontWeight:700,textDecoration:'none'}}>Forgot password?</a>
              </div>
              <div className="auth-pw-wrap" style={{position:'relative'}}>
                <input id="password" type={showPw?'text':'password'} className="form-control" placeholder="Enter your password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} />
                <button type="button" className="auth-pw-toggle" onClick={()=>setShowPw(!showPw)} aria-label="Show or hide password" style={{position:'absolute',right:8,top:'50%',transform:'translateY(-50%)',background:'none',border:'none'}}>
                  <i className={showPw?'far fa-eye-slash':'far fa-eye'}></i>
                </button>
              </div>
            </div>
            <button type="submit" className="btn-auth-submit" id="login-submit" disabled={loading}>
              <i className="fas fa-sign-in-alt me-2"></i>{loading?'Signing in…':'Sign In'}
            </button>
          </form>
          <p className="auth-bottom-link">Don't have an account? <a href="/register">Register Now</a></p>
        </div>
      </div>
    </div>
  )
}
