import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const typeClass = (slug) => {
  const s = (slug||'').toLowerCase()
  if (s.includes('public-university') || s.includes('public university')) return 'ct-public-university'
  if (s.includes('private-university') || s.includes('private university')) return 'ct-private-university'
  if (s.includes('kmtc')) return 'ct-kmtc'
  if (s.includes('private-tvet') || s.includes('private tvet')) return 'ct-private-tvet'
  if (s.includes('public-tvet') || s.includes('public tvet')) return 'ct-public-tvet'
  if (s.includes('tvet')) return 'ct-tvet'
  if (s.includes('ttc')) return 'ct-ttc'
  if (s.includes('special')) return 'ct-specialized'
  return ''
}

const typeIcon = (slug) => {
  const s = (slug||'').toLowerCase()
  if (s.includes('public-university') || s.includes('public university')) return 'fa-university'
  if (s.includes('private-university') || s.includes('private university')) return 'fa-building'
  if (s.includes('kmtc')) return 'fa-hospital-alt'
  if (s.includes('private-tvet') || s.includes('private tvet')) return 'fa-cogs'
  if (s.includes('public-tvet') || s.includes('public tvet')) return 'fa-tools'
  if (s.includes('tvet')) return 'fa-wrench'
  if (s.includes('ttc')) return 'fa-chalkboard-teacher'
  if (s.includes('special')) return 'fa-star'
  return 'fa-school'
}

export default function InstitutionTypes() {
  const [types, setTypes] = useState([])
  useEffect(() => { fetch('/api/v1/institution-types/').then(r=>r.json()).then(d=>setTypes(d.results||d)) }, [])

  return (
    <div>
      <style>{`
        .itl-header { background:#0a0f2c; padding:2rem 0 2.5rem; position:relative; overflow:hidden; }
        .itl-eyebrow { display:inline-flex; align-items:center; gap:0.4rem; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.15); color:rgba(255,255,255,0.8); border-radius:999px; padding:4px 14px; font-size:0.72rem; font-weight:700; letter-spacing:0.05em; margin-bottom:0.85rem; }
        .itl-title { color:#fff; font-size:clamp(1.6rem,4vw,2.2rem); font-weight:900; margin:0 0 0.4rem; letter-spacing:-0.5px; }
        .itl-subtitle { color:rgba(255,255,255,0.52); font-size:0.88rem; margin:0; max-width:400px; }
        .itl-body { padding:2rem 0 4rem; }
        .itl-section-hd { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.1rem; }
        .itl-section-hd h2 { font-size:0.97rem; font-weight:800; color:#1e293b; margin:0; }
        .itl-section-hd span { font-size:0.77rem; font-weight:600; color:#94a3b8; }
        .itl-grid { display:grid; grid-template-columns:1fr; gap:0.8rem; }
        @media (min-width:480px){.itl-grid{grid-template-columns:repeat(2,1fr);}}
        @media (min-width:720px){.itl-grid{grid-template-columns:repeat(3,1fr);}}
        @media (min-width:900px){.itl-grid{grid-template-columns:repeat(4,1fr);}}
        .ct-public-university{--acc:#1e3a8a;--acb:#eff6ff;--acs:rgba(30,58,138,0.12);}
        .ct-private-university{--acc:#7c3aed;--acb:#f5f3ff;--acs:rgba(124,58,237,0.12);}
        .ct-kmtc{--acc:#dc2626;--acb:#fef2f2;--acs:rgba(220,38,38,0.12);}
        .ct-public-tvet{--acc:#059669;--acb:#ecfdf5;--acs:rgba(5,150,105,0.12);}
        .ct-private-tvet{--acc:#0891b2;--acb:#ecfeff;--acs:rgba(8,145,178,0.12);}
        .ct-ttc{--acc:#d97706;--acb:#fffbeb;--acs:rgba(217,119,6,0.12);}
        .ct-tvet{--acc:#059669;--acb:#ecfdf5;--acs:rgba(5,150,105,0.12);}
        .ct-specialized{--acc:#0f766e;--acb:#f0fdfa;--acs:rgba(15,118,110,0.12);}
        .type-card { background:#fff; border-radius:16px; border:1.5px solid #edf0f4; padding:1.25rem 1rem 1.1rem; text-decoration:none; color:inherit; display:flex; flex-direction:column; align-items:center; gap:0.6rem; text-align:center; box-shadow:0 1px 4px rgba(0,0,0,0.04); transition:transform 0.26s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.22s ease, border-color 0.2s; position:relative; overflow:hidden; }
        .type-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:var(--acc,#2563eb); border-radius:16px 16px 0 0; }
        .type-card:hover { box-shadow:0 14px 36px var(--acs,rgba(0,0,0,0.1)); border-color:var(--acc,#2563eb); text-decoration:none; color:inherit; transform:translateY(-3px); }
        .type-icon { width:54px; height:54px; border-radius:50%; position:relative; background-color:var(--acb,#eff6ff); transition:transform 0.26s cubic-bezier(0.34,1.56,0.64,1); }
        .type-card:hover .type-icon { transform:scale(1.14); }
        .type-icon-badge { position:absolute; bottom:-3px; right:-3px; width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.65rem; color:#fff; background:var(--acc,#1e3a8a); border:2px solid #fff; }
        .type-title { font-size:0.88rem; font-weight:800; color:#1e293b; line-height:1.3; }
        .type-count { font-size:0.73rem; font-weight:600; color:#94a3b8; }
      `}</style>
      <div className="itl-header">
        <div className="container">
          <div className="itl-eyebrow"><i className="fas fa-university me-1"></i>Kenya Institutions</div>
          <h1 className="itl-title">Browse Institutions</h1>
          <p className="itl-subtitle">Universities, KMTCs, TVETs, and TTCs. Find the right fit for your pathway.</p>
        </div>
      </div>
      <div className="container itl-body">
        {types.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="fas fa-university fa-3x mb-3 opacity-40"></i>
            <h5>No institution types available yet</h5>
          </div>
        ) : (
          <>
            <div className="itl-section-hd">
              <h2>Browse by Type</h2>
              <span>{types.length} types</span>
            </div>
            <div className="itl-grid">
              {types.map(t => (
                <Link to={`/institution-types/${t.slug}`} key={t.slug} className={`type-card ${typeClass(t.slug)}`}>
                  <div className="type-icon">
                    <span className="type-icon-badge"><i className={`fas ${typeIcon(t.slug)}`}></i></span>
                  </div>
                  <div className="type-title">{t.name}</div>
                  {t.inst_count != null && <div className="type-count">{t.inst_count} institution{t.inst_count !== 1 ? 's' : ''}</div>}
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
