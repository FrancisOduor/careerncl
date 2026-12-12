import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function InstitutionDetail() {
  const { slug } = useParams()
  const [inst, setInst] = useState(null)
  useEffect(() => { fetch(`/api/v1/institutions/${slug}/`).then(r=>r.json()).then(setInst) }, [slug])
  if (!inst) return <div className="container py-5 text-center">Loading...</div>
  return (
    <div>
      <style>{`
        .inst-logo { width:64px; height:64px; border-radius:16px; flex-shrink:0; background:#fff; color:#0a0f2c; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:1rem; overflow:hidden; }
        .inst-logo img { width:100%; height:100%; object-fit:contain; padding:6px; }
        .inst-pills { display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.45rem; }
        .inst-pill { display:inline-flex; align-items:center; gap:0.35rem; font-size:0.74rem; font-weight:600; color:rgba(255,255,255,0.85); background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.12); padding:0.2rem 0.6rem; border-radius:999px; text-decoration:none; }
        a.inst-pill:hover { color:#fff; background:rgba(255,255,255,0.14); }
      `}</style>
      <div className="page-hero" style={{background:'#0a0f2c',padding:'2rem 0'}}>
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link to="/institutions" className="text-white-50 text-decoration-none">Institutions</Link></li>
              <li className="breadcrumb-item text-white-50">{inst.type}</li>
              <li className="breadcrumb-item active text-white">{inst.name}</li>
            </ol>
          </nav>
          <div className="d-flex align-items-center gap-3">
            <div className="inst-logo">
              {inst.logo ? <img src={inst.logo} alt={inst.name} /> : <span>{(inst.name||'').slice(0,2).toUpperCase()}</span>}
            </div>
            <div>
              <h1 className="mb-1 text-white fw-bold">{inst.name}</h1>
              <div className="inst-pills">
                {inst.type && <span className="inst-pill">{inst.type}</span>}
                {inst.location && <span className="inst-pill"><i className="fas fa-map-marker-alt"></i>{inst.location}</span>}
                {inst.website && <a href={inst.website} target="_blank" rel="noreferrer" className="inst-pill">Website <i className="fas fa-external-link-alt"></i></a>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <p>{inst.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
