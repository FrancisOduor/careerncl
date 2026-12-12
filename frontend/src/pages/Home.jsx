import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const sampleMatches = [
  { pathway: 'Degree', course: 'BSc Nursing', tag: 'Eligible', color: '#2563eb' },
  { pathway: 'KMTC', course: 'Dip. Clinical Med', tag: 'Eligible', color: '#16a34a' },
  { pathway: 'TVET', course: 'Dip. Electrical', tag: 'Eligible', color: '#7c3aed' },
]

const pathways = [
  { name: 'Degree', icon: 'fa-graduation-cap', rule: 'Cluster points vs cutoff', color: '#2563eb', url: '/career' },
  { name: 'Diploma', icon: 'fa-certificate', rule: 'Mean grade vs minimum', color: '#16a34a', url: '/career' },
  { name: 'KMTC', icon: 'fa-heartbeat', rule: 'Mean grade vs minimum', color: '#dc2626', url: '/career' },
  { name: 'TVET', icon: 'fa-tools', rule: 'Mean grade vs minimum', color: '#7c3aed', url: '/career' },
  { name: 'TTC', icon: 'fa-chalkboard-teacher', rule: 'Mean grade vs minimum', color: '#d97706', url: '/career' },
]

export default function Home() {
  const [stories, setStories] = useState([])
  const [articles, setArticles] = useState([])
  useEffect(() => { fetch('/api/v1/success-stories/').then(r=>r.json()).then(d=>setStories(d.results||d)) }, [])
  useEffect(() => { fetch('/api/v1/resources/').then(r=>r.json()).then(d=>setArticles(d.results||d)) }, [])

  return (
    <div>
      <section className="hm-hero photo-hero" style={{'--photo':'url(/images/photos/graduation.webp)'}}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="hm-pill">KCSE course matching · CareerNext AI</span>
              <h1>See every course your KCSE grades qualify for</h1>
              <p className="hm-lead">Enter your results once. We match you to every university, KMTC, TVET and TTC course you qualify for, and CareerNext AI helps you choose the right one.</p>
              <div className="hm-cta d-flex gap-2 flex-wrap">
                <Link to="/career" className="btn btn-primary"><i className="fas fa-bullseye me-2"></i>Find My Courses</Link>
                <Link to="/register" className="btn btn-outline-primary"><i className="fas fa-user-plus me-2"></i>Create Free Account</Link>
              </div>
              <p className="hm-trust mt-3">
                <span className="me-3"><i className="fas fa-database me-1"></i>Built on KUCCPS portal data</span>
                <span><i className="fas fa-shield-halved me-1"></i>Your results stay private</span>
              </p>
              <nav className="hm-quick d-flex flex-wrap gap-2 mt-3" aria-label="Choose a pathway">
                {pathways.map(p => (
                  <Link key={p.name} to={p.url} className="btn btn-sm btn-outline-secondary"><i className={`fas ${p.icon} me-1`}></i>{p.name}</Link>
                ))}
              </nav>
            </div>
            <div className="col-lg-5 d-none d-lg-block">
              <div className="card shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-2"><span>Sample match results</span><span className="text-success">●</span></div>
                  {sampleMatches.map((m,i) => (
                    <div className="d-flex align-items-center gap-2 mb-2" key={i}>
                      <span style={{width:4,height:32,background:m.color,borderRadius:2}}></span>
                      <div className="flex-grow-1"><div>{m.course}</div><small className="text-muted">{m.pathway}</small></div>
                      <span className="badge bg-success">{m.tag}</span>
                    </div>
                  ))}
                  <div className="small text-muted mt-2"><i className="fas fa-brain me-1"></i>"Which of these suits me if I prefer hands-on work?" Ask CareerNext AI.</div>
                </div>
              </div>
            </div>
          </div>
          <div className="row g-3 mt-4 text-center">
            {[{num:'5000',label:'Courses'},{num:'100',label:'Institutions'},{num:'60',label:'Careers'}].map((s,i) => (
              <div className="col" key={i}>
                <div className="hm-stat"><div className="h3 mb-0">{s.num}+</div><div className="small text-muted">{s.label}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <span className="section-eyebrow">Course Matching</span>
            <h2 className="section-header">Matched the way KUCCPS places you</h2>
            <p className="section-sub">Each pathway is checked against the rule that actually applies to it.</p>
          </div>
          <div className="row g-3">
            {pathways.map(p => (
              <div className="col-md-4" key={p.name}>
                <Link to={p.url} className="card text-decoration-none h-100">
                  <div className="card-body">
                    <div className="mb-2" style={{color:p.color}}><i className={`fas ${p.icon} fa-2x`}></i></div>
                    <h5>{p.name}</h5>
                    <p className="text-muted small mb-0">{p.rule}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <span className="section-eyebrow">Platform</span>
            <h2 className="section-header">Everything after your results</h2>
          </div>
          <div className="row g-3">
            {[
              { icon:'fa-bullseye', color:'primary', title:'Course Matching Engine', text:'Every Degree, Diploma, KMTC, TVET and TTC course you qualify for.', to:'/career' },
              { icon:'fa-brain', color:'info', title:'CareerNext AI', text:'Ask which course fits you.', to:'/career' },
              { icon:'fa-clipboard-question', color:'success', title:'Career Quiz', text:'Discover careers that match your interests.', to:'/career' },
              { icon:'fa-user-tie', color:'warning', title:'Career Profiles', text:'60+ careers with salary info.', to:'/career' },
              { icon:'fa-university', color:'secondary', title:'All Institutions', text:'Universities, KMTCs, TVETs & TTCs.', to:'/institutions' },
              { icon:'fa-calculator', color:'danger', title:'Cluster Points Calculator', text:'Check your degree cluster points.', to:'/calculator' },
            ].map((f,i) => (
              <div className="col-md-4" key={i}>
                <Link to={f.to} className="card text-decoration-none h-100">
                  <div className="card-body d-flex gap-3">
                    <div><i className={`fas ${f.icon} fa-2x text-${f.color}`}></i></div>
                    <div><h5>{f.title}</h5><p className="text-muted small mb-0">{f.text}</p></div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="section-header">From KCSE Results to Real Careers</h2>
          </div>
          <div className="d-flex gap-3 overflow-auto pb-2">
            {stories.map((s,i) => (
              <div className="card flex-shrink-0" style={{minWidth:320}} key={i}>
                <div className="card-body">
                  <div className="fw-bold">{s.name}</div>
                  <div className="small text-muted">{s.county}</div>
                  <blockquote className="mt-2 small">"{s.quote}"</blockquote>
                  <div className="small fw-bold mt-2">{s.course_name}</div>
                  <div className="small text-muted">{s.institution}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="py-5">
          <div className="container">
            <div className="d-flex justify-content-between align-items-end mb-3">
              <h2 className="section-header mb-0">Latest Guides & Updates</h2>
              <Link to="/resources" className="btn btn-outline-primary btn-sm">View all articles</Link>
            </div>
            <div className="row g-3">
              {articles.slice(0,6).map((a,i) => (
                <div className="col-md-4" key={i}>
                  <div className="card h-100">
                    <div className="card-body">
                      <h5>{a.title}</h5>
                      <p className="text-muted small">{a.excerpt}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-3">Ready to see your matches?</h2>
          <p className="text-muted mb-3">Enter your KCSE results once and let CareerNext show you every course you qualify for.</p>
          <div className="d-flex gap-2 justify-content-center">
            <Link to="/register" className="btn btn-primary">Create Account</Link>
            <Link to="/career" className="btn btn-outline-primary">Find My Courses</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
