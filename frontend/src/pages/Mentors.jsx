import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Mentors() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [institution, setInstitution] = useState('')
  const [year, setYear] = useState('')
  const [rating, setRating] = useState('')
  const [loading, setLoading] = useState(false)

  const load = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (institution) params.set('institution', institution)
    if (year) params.set('year', year)
    if (rating) params.set('rating', rating)
    fetch(`/api/v1/mentors/?${params.toString()}`).then(r=>r.json()).then(d=>setItems(d.results||d)).catch(()=>setItems([])).finally(()=>setLoading(false))
  }
  useEffect(() => { load() }, [])

  const clear = () => { setQ(''); setInstitution(''); setYear(''); setRating(''); setTimeout(load, 0) }

  return (
    <div>
      <div className="mentor-hero photo-hero py-5 mb-0 text-center" style={{'--photo':"url('/images/photos/mentoring.webp')",'--photo-sm':"url('/images/photos/mentoring-800.webp')"}}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <span className="badge bg-white bg-opacity-20 text-white fw-semibold px-3 py-2 rounded-pill mb-3 d-inline-flex align-items-center gap-2" style={{border:'1px solid rgba(255,255,255,.3)'}}>
                <i className="bi bi-patch-check-fill text-warning"></i> Verified Current Students
              </span>
              <h1 className="display-5 fw-bold mb-3" style={{color:'#fff',letterSpacing:'-.5px'}}>Talk to Someone Already There</h1>
              <p className="mb-4" style={{color:'rgba(255,255,255,.85)',fontSize:'1.1rem'}}>15-minute WhatsApp call with a real university or KMTC student. Honest answers, real insights. <strong style={{color:'#fde68a'}}>KES 500.</strong></p>
              <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
                <div className="hero-pill"><i className="bi bi-clock me-1"></i>15-min session</div>
                <div className="hero-pill"><i className="bi bi-phone me-1"></i>M-Pesa payment</div>
                <div className="hero-pill"><i className="bi bi-shield-check me-1"></i>ID-verified mentors</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hiw-strip py-3 mb-4" style={{background:'#f0fdf4',borderBottom:'1px solid #bbf7d0'}}>
        <div className="container">
          <div className="row g-0 justify-content-center text-center">
            {[{n:1,l:'Find a mentor',s:'Search by course'},{n:2,l:'Book a slot',s:'Pick a time'},{n:3,l:'Pay KES 500',s:'via M-Pesa'},{n:4,l:'WhatsApp call',s:'Short call, real talk'}].map((h,i) => (
              <div className="col-auto hiw-step d-flex align-items-center" key={i}>
                <div className="hiw-num" style={{width:28,height:28,borderRadius:'50%',background:'#16a34a',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.8rem'}}>{h.n}</div>
                <div className="hiw-label ms-2" style={{fontSize:'0.8rem'}}>{h.l}<br /><span style={{fontSize:'0.7rem',color:'#64748b'}}>{h.s}</span></div>
                {i < 3 && <i className="bi bi-chevron-right mx-2 text-muted"></i>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mb-5">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4">
              <form onSubmit={e=>{e.preventDefault();load()}}>
                <div className="row g-2 align-items-end">
                  <div className="col-12 col-md">
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3"><i className="bi bi-search text-muted"></i></span>
                      <input type="text" className="form-control border-start-0 rounded-end-pill pe-4" placeholder="Search by course, university, or name…" value={q} onChange={e=>setQ(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-6 col-md-auto">
                    <select className="form-select rounded-pill" value={institution} onChange={e=>setInstitution(e.target.value)}>
                      <option value="">All Institutions</option>
                    </select>
                  </div>
                  <div className="col-6 col-md-auto">
                    <select className="form-select rounded-pill" value={year} onChange={e=>setYear(e.target.value)}>
                      <option value="">Any Year</option>
                      <option value="1">Year 1</option><option value="2">Year 2</option><option value="3">Year 3</option><option value="4">Year 4</option>
                    </select>
                  </div>
                  <div className="col-6 col-md-auto">
                    <select className="form-select rounded-pill" value={rating} onChange={e=>setRating(e.target.value)}>
                      <option value="">Any Rating</option>
                      <option value="4">★★★★+ (4+)</option>
                      <option value="3">★★★+ (3+)</option>
                    </select>
                  </div>
                  <div className="col-6 col-md-auto d-flex gap-2">
                    <button type="submit" className="btn btn-primary rounded-pill px-4 fw-semibold flex-grow-1">Search</button>
                    {(q||institution||year||rating) && <button type="button" className="btn btn-outline-secondary rounded-pill px-3" onClick={clear}><i className="bi bi-x-lg"></i></button>}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        {loading ? <div className="text-center py-5">Loading...</div> : (
          items.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-3" style={{fontSize:'3rem',opacity:0.3}}><i className="bi bi-people"></i></div>
              <h5 className="fw-bold mb-2">{q ? `No mentors match "${q}"` : 'No student mentors yet'}</h5>
              <p className="text-muted small mb-4">{q ? 'Try a different course name or university, or clear all filters.' : 'Check back soon.'}</p>
            </div>
          ) : (
            <>
              <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
                <h6 className="fw-bold mb-0 text-muted" style={{fontSize:'.85rem',letterSpacing:'.02em'}}>{items.length} mentor{items.length !== 1 ? 's' : ''}{q ? ` for "${q}"` : ''}</h6>
              </div>
              <div className="row g-4">
                {items.map((m,i) => (
                  <div className="col-md-4" key={i}>
                    <div className="card h-100 shadow-sm">
                      <div className="card-body">
                        <div className="d-flex align-items-center gap-3 mb-2">
                          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{width:48,height:48,fontWeight:800}}>{(m.name||'?').charAt(0)}</div>
                          <div>
                            <h5 className="mb-0">{m.name}</h5>
                            <small className="text-muted">{m.specialty}</small>
                          </div>
                        </div>
                        <p className="small text-muted">{m.bio}</p>
                        <Link to="/mentors" className="btn btn-sm btn-primary">Book Session</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )
        )}
      </div>
    </div>
  )
}
