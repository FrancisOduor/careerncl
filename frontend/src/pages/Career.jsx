import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AIChat, LoadingSpinner, StatCard } from '../components'

const pathways = [
  { cls: 'degree', icon: 'bi-mortarboard-fill', title: 'Degree', subtitle: 'Cluster points vs cutoff', to: '/career/input/degree', color: '#2563eb', desc: 'University degrees via KUCCPS placement. 18 clusters, cutoff-based matching.' },
  { cls: 'diploma', icon: 'bi-award-fill', title: 'Diploma', subtitle: 'Mean grade vs minimum', to: '/career/input/diploma', color: '#16a34a', desc: '2-3 year diplomas at TVETs and universities. Mean grade entry requirement.' },
  { cls: 'certificate', icon: 'bi-patch-check-fill', title: 'Certificate', subtitle: 'Mean grade vs minimum', to: '/career/input/certificate', color: '#0d9488', desc: '1-2 year certificates. Craft/artisan level training at TVETs.' },
  { cls: 'kmtc', icon: 'bi-heart-pulse-fill', title: 'KMTC', subtitle: 'Mean grade vs minimum', to: '/career/input/kmtc', color: '#dc2626', desc: 'Medical training college courses. Nursing, clinical medicine, pharmacy, etc.' },
  { cls: 'tvet', icon: 'bi-tools', title: 'TVET', subtitle: 'Mean grade vs minimum', to: '/career/input/tvet', color: '#7c3aed', desc: 'Technical & vocational education. Engineering, hospitality, ICT, agriculture.' },
  { cls: 'ttc', icon: 'bi-book-fill', title: 'TTC', subtitle: 'Mean grade vs minimum', to: '/career/input/ttc', color: '#d97706', desc: 'Teacher training colleges. Primary teacher education (PTE), ECDE, SNE.' }
]

const features = [
  { icon: 'fa-bullseye', color: 'primary', title: 'Official KUCCPS Data', text: 'All 18 clusters, cutoffs, and course requirements from the official portal.' },
  { icon: 'fa-brain', color: 'info', title: 'CareerNext AI', text: 'Ask questions about courses, careers, and pathways in natural language.' },
  { icon: 'fa-clipboard-question', color: 'success', title: 'Career Quiz', text: 'Discover careers matching your interests, values, and personality.' },
  { icon: 'fa-user-tie', color: 'warning', title: '60+ Career Profiles', text: 'Salary ranges, growth, skills, and entry paths for each career.' },
  { icon: 'fa-university', color: 'secondary', title: '100+ Institutions', text: 'Universities, KMTCs, TVETs, TTCs with course listings and contacts.' },
  { icon: 'fa-calculator', color: 'danger', title: 'Cluster Calculator', text: 'Instant weighted formula calculation for all 18 degree clusters.' }
]

const stats = [
  { num: '1,200+', label: 'Courses', icon: 'fa-book', color: 'primary' },
  { num: '100+', label: 'Institutions', icon: 'fa-university', color: 'success' },
  { num: '6', label: 'Pathways', icon: 'fa-route', color: 'info' },
  { num: '18', label: 'KUCCPS Clusters', icon: 'fa-layer-group', color: 'warning' },
  { num: '60+', label: 'Career Profiles', icon: 'fa-user-tie', color: 'purple' },
  { num: '46', label: 'KCSE Subjects', icon: 'fa-list', color: 'danger' }
]

export default function Career() {
  const [showChat, setShowChat] = useState(false)
  const [selectedPathway, setSelectedPathway] = useState(null)
  const [userGrades, setUserGrades] = useState(null)
  const [clusterPoints, setClusterPoints] = useState(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('career_engine_grades')
      if (saved) {
        const parsed = JSON.parse(saved)
        setUserGrades(parsed)
        if (parsed.cluster_points) setClusterPoints(parsed.cluster_points)
      }
    } catch (e) {}
  }, [])

  const handlePathwaySelect = (pathway) => {
    setSelectedPathway(pathway)
    setShowChat(true)
  }

  const handleChatClose = () => {
    setShowChat(false)
    setSelectedPathway(null)
  }

  return (
    <div>
      <style>{`
        .cn-hero { background:#0c1f5e; padding:4.5rem 0 4.5rem; text-align:center; position:relative; overflow:hidden; }
        .cn-hero::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(14,30,94,0.95),rgba(30,58,138,0.9)),url('/images/patterns/grid.svg'); background-size:cover; }
        .hero-badge-pill { display:inline-flex; align-items:center; gap:7px; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.25); border-radius:50px; padding:5px 16px; font-size:0.75rem; font-weight:700; color:#dbeafe; letter-spacing:0.04em; margin-bottom:1.4rem; }
        .hero-badge-dot { width:7px; height:7px; border-radius:50%; background:#4ade80; animation:pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .cn-hero h1 { font-size:clamp(2.1rem,5.5vw,3.2rem); font-weight:900; color:#fff; line-height:1.13; letter-spacing:-0.03em; margin-bottom:1.2rem; }
        .cn-hero h1 .accent { color:#bfdbfe; }
        .cn-hero .hero-lead { font-size:1.05rem; color:rgba(255,255,255,0.88); line-height:1.65; max-width:540px; margin:0 auto 2rem; }
        .hero-ctas { display:flex; flex-wrap:wrap; gap:0.85rem; justify-content:center; margin-bottom:3rem; }
        .btn-hero-primary { display:inline-flex; align-items:center; gap:9px; background:#fff; color:#1e3a8a; font-weight:800; font-size:0.95rem; padding:0.8rem 1.9rem; border-radius:12px; border:none; text-decoration:none; box-shadow:0 4px 14px rgba(0,0,0,0.15); transition:all 0.2s; }
        .btn-hero-primary:hover { background:#e2e8f0; color:#1e3a8a; text-decoration:none; transform:translateY(-2px); box-shadow:0 6px 20px rgba(0,0,0,0.2); }
        .btn-hero-secondary { display:inline-flex; align-items:center; gap:8px; background:transparent; color:#fff; font-weight:700; font-size:0.95rem; padding:0.8rem 1.7rem; border-radius:12px; border:1.5px solid rgba(255,255,255,0.5); text-decoration:none; transition:all 0.2s; }
        .btn-hero-secondary:hover { background:rgba(255,255,255,0.12); color:#fff; text-decoration:none; }
        .hero-stats { display:inline-flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0 2.5rem; padding:1.4rem 2.5rem; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.18); border-radius:18px; }
        .stat-item { display:flex; align-items:center; gap:10px; padding:0.4rem 0; }
        .stat-item + .stat-item { border-left:1px solid rgba(255,255,255,0.18); padding-left:2.5rem; }
        .stat-num { font-size:1.4rem; font-weight:900; color:#fff; line-height:1; }
        .stat-label { font-size:0.72rem; font-weight:600; color:rgba(255,255,255,0.85); text-transform:uppercase; letter-spacing:0.07em; line-height:1.3; white-space:nowrap; }
        @media (max-width:576px) { .hero-stats { gap:1rem 1.5rem; padding:1.1rem 1.5rem; } .stat-item + .stat-item { border-left:none; padding-left:0; } }
        .hiw-section { background:#f8fafc; padding:5rem 0 4.5rem; }
        .hiw-step { text-align:center; padding:0 1rem; }
        .hiw-num-circle { width:52px; height:52px; border-radius:50%; background:#1e3a8a; color:#fff; display:flex; align-items:center; justify-content:center; font-size:1.25rem; margin:0 auto 1.25rem; }
        .hiw-step h6 { font-size:1.02rem; font-weight:800; color:#1e293b; margin-bottom:0.5rem; }
        .hiw-step p { font-size:0.88rem; color:#475569; line-height:1.6; margin:0; }
        .section-eyebrow { display:inline-block; font-size:0.72rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#1e3a8a; background:#dbeafe; border-radius:20px; padding:4px 14px; margin-bottom:0.8rem; }
        .section-title { font-size:clamp(1.5rem,3.5vw,2rem); font-weight:900; color:#1e293b; letter-spacing:-0.025em; line-height:1.2; }
        .pathway-section { background:#fff; padding:4rem 0 4.5rem; }
        .pathway-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.2rem; max-width:980px; margin:0 auto; }
        @media (max-width:768px) { .pathway-grid { grid-template-columns:repeat(2,1fr); gap:0.9rem; } }
        @media (max-width:420px) { .pathway-grid { grid-template-columns:1fr; gap:0.7rem; } }
        .pathway-card { background:#fff; border:1px solid #e2e8f0; border-radius:1rem; padding:1.75rem 1.25rem 1.5rem; text-align:center; text-decoration:none; color:inherit; display:flex; flex-direction:column; align-items:center; gap:0.65rem; transition:all 0.2s; position:relative; overflow:hidden; }
        .pathway-card::before { content:''; position:absolute; top:0; left:0; right:0; height:4px; background:var(--pathway-color); transform:scaleX(0); transform-origin:left; transition:transform 0.3s; }
        .pathway-card:hover { text-decoration:none; color:inherit; background:#f8fafc; box-shadow:0 8px 24px rgba(0,0,0,0.08); transform:translateY(-4px); }
        .pathway-card:hover::before { transform:scaleX(1); }
        .pathway-icon { width:62px; height:62px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.65rem; flex-shrink:0; background:var(--pathway-bg); color:var(--pathway-color); }
        .degree { --pathway-color:#2563eb; --pathway-bg:#e0e7ff; }
        .diploma { --pathway-color:#16a34a; --pathway-bg:#dcfce7; }
        .certificate { --pathway-color:#0d9488; --pathway-bg:#ccfbf1; }
        .kmtc { --pathway-color:#dc2626; --pathway-bg:#fee2e2; }
        .tvet { --pathway-color:#7c3aed; --pathway-bg:#f5f3ff; }
        .ttc { --pathway-color:#d97706; --pathway-bg:#fef3c7; }
        .pathway-title { font-size:1rem; font-weight:800; color:#1e293b; line-height:1.3; }
        .pathway-subtitle { font-size:0.82rem; color:#475569; line-height:1.5; }
        .feature-card { background:#fff; border:1px solid #e2e8f0; border-radius:1rem; padding:1.5rem; height:100%; transition:all 0.2s; }
        .feature-card:hover { box-shadow:0 8px 24px rgba(0,0,0,0.08); transform:translateY(-2px); }
        .feature-icon { width:48px; height:48px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:1.25rem; margin-bottom:1rem; }
        .stat-card-custom { background:#fff; border:1px solid #e2e8f0; border-radius:1rem; padding:1.5rem; text-align:center; height:100%; }
        .stat-icon-custom { width:48px; height:48px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:1.25rem; margin:0 auto 1rem; }
      `}</style>

      <section className="cn-hero" style={{'--photo':"url('/images/photos/students-laptop.webp')",'--photo-sm':"url('/images/photos/students-laptop-800.webp')"}}>
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="hero-badge-pill"><span className="hero-badge-dot"></span>KUCCPS 2026 · Updated &amp; Fully Accessible</div>
          <h1>Find Every Course<br /><span className="accent">You Qualify For</span> After KCSE</h1>
          <p className="hero-lead">Enter your KCSE grades. We calculate your cluster points and match you to courses at universities, KMTCs, TVETs and TTCs, instantly. No guesswork. No spreadsheets.</p>
          <div className="hero-ctas">
            <a href="#pathway-section" className="btn-hero-primary"><i className="bi bi-rocket-takeoff-fill"></i> Launch Career Engine</a>
            <Link to="/calculator" className="btn-hero-secondary"><i className="bi bi-calculator-fill"></i> Calculate Points</Link>
          </div>
          <div className="hero-stats">
            {stats.slice(0,4).map((s,i) => (
              <div className="stat-item" key={i}>
                <div><div className="stat-num">{s.num}</div><div className="stat-label">{s.label}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hiw-section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow">How It Works</div>
            <h2 className="section-title">From Grades to Course Matches<br className="d-none d-md-block" /> in Three Steps</h2>
          </div>
          <div className="row g-5 justify-content-center" style={{maxWidth:820,margin:'0 auto'}}>
            <div className="col-md-4 hiw-step">
              <div className="hiw-num-circle"><i className="bi bi-pencil-square"></i></div>
              <h6>Enter Your KCSE Grades</h6>
              <p>Input your subject grades: Maths, English, Sciences and electives. We support all 46 KCSE subjects.</p>
            </div>
            <div className="col-md-4 hiw-step">
              <div className="hiw-num-circle"><i className="bi bi-bar-chart-fill"></i></div>
              <h6>Calculate Cluster Points</h6>
              <p>We compute all 18 KUCCPS clusters instantly using the official weighted formula. No manual maths.</p>
            </div>
            <div className="col-md-4 hiw-step">
              <div className="hiw-num-circle"><i className="bi bi-patch-check-fill"></i></div>
              <h6>See Every Course You Qualify For</h6>
              <p>Browse matched courses by pathway (degree, diploma, KMTC, TVET and more), ranked by fit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pathway-section" id="pathway-section">
        <div className="container">
          <div className="text-center mb-4">
            <div className="section-eyebrow">Choose Your Pathway</div>
            <h2 className="section-title">Which route fits you?</h2>
            <p className="text-muted mt-2" style={{maxWidth:600,margin:'0 auto'}}>Each pathway uses different eligibility rules. Degrees use cluster points; others use mean grade minimums.</p>
          </div>
          <div className="pathway-grid">
            {pathways.map(p => (
              <button
                key={p.title}
                className={`pathway-card ${p.cls}`}
                onClick={() => handlePathwaySelect(p)}
                style={{border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left'}}
              >
                <div className="pathway-icon"><i className={`bi ${p.icon}`}></i></div>
                <div className="pathway-title">{p.title}</div>
                <div className="pathway-subtitle">{p.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow">Platform Features</div>
            <h2 className="section-title">Everything You Need After KCSE</h2>
          </div>
          <div className="row g-4">
            {features.map((f,i) => (
              <div className="col-md-4" key={i}>
                <div className="feature-card">
                  <div className={`feature-icon bg-${f.color}-subtle text-${f.color}`}><i className={`fas ${f.icon}`}></i></div>
                  <h5>{f.title}</h5>
                  <p className="text-muted small mb-0">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow">By The Numbers</div>
            <h2 className="section-title">Platform Coverage</h2>
          </div>
          <div className="row g-4">
            {stats.map((s,i) => (
              <div className="col-6 col-md-4 col-lg-2" key={i}>
                <div className="stat-card-custom">
                  <div className={`stat-icon-custom bg-${s.color}-subtle text-${s.color}`}><i className={`fas ${s.icon}`}></i></div>
                  <div className="fw-bold" style={{fontSize: '2rem', lineHeight: 1.2}}>{s.num}</div>
                  <div className="text-muted small">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-3">Ready to See Your Matches?</h2>
          <p className="text-white-50 mb-4" style={{maxWidth:600,margin:'0 auto'}}>Enter your KCSE results once and let CareerNext show you every course you qualify for across all pathways.</p>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            <Link to="/register" className="btn btn-light btn-lg px-4"><i className="fas fa-user-plus me-2"></i>Create Free Account</Link>
            <a href="#pathway-section" className="btn btn-outline-light btn-lg px-4"><i className="fas fa-rocket me-2"></i>Launch Career Engine</Link>
          </div>
        </div>
      </section>

      {showChat && selectedPathway && (
        <div className="fixed-top d-flex align-items-center justify-content-center" style={{inset:0, background:'rgba(0,0,0,0.5)', zIndex:1050}}>
          <div className="bg-white rounded-3 shadow-lg w-100 h-100 max-w-lg d-flex flex-column" style={{maxWidth: '480px', maxHeight: '90vh'}}>
            <AIChat
              pathway={selectedPathway.title.toLowerCase()}
              grades={userGrades}
              clusterPoints={clusterPoints}
              onClose={handleChatClose}
            />
          </div>
        </div>
      )}
    </div>
  )
}