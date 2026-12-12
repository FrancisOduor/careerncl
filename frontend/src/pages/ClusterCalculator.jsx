import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { LoadingSpinner, StatCard, Alert, ClusterCard } from '../components'

const GRADE_POINTS = { 'A': 12, 'A-': 11, 'B+': 10, 'B': 9, 'B-': 8, 'C+': 7, 'C': 6, 'C-': 5, 'D+': 4, 'D': 3, 'D-': 2, 'E': 1 }
const GRADE_MIDPOINTS = { 'A': 90.2, 'A-': 77.5, 'B+': 71.0, 'B': 66.0, 'B-': 60.0, 'C+': 56.0, 'C': 50.0, 'C-': 46.0, 'D+': 40.0, 'D': 36.0, 'D-': 31.0, 'E': 14.0 }
const GRADES = ['', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'E']

const SUBJECT_GROUPS = {
  'Compulsory (Used in Aggregate)': ['Mathematics', 'English', 'Kiswahili'],
  'Sciences': ['Biology', 'Chemistry', 'Physics'],
  'Humanities': ['History', 'Geography', 'CRE', 'IRE', 'HRE'],
  'Technical & Applied': ['Business Studies', 'Agriculture', 'Computer Studies', 'Home Science', 'Art & Design', 'Music', 'Woodwork', 'Metalwork', 'Building Construction', 'Power Mechanics', 'Electricity', 'Drawing & Design', 'Aviation Technology', 'French', 'German', 'Arabic', 'Kenyan Sign Language']
}

const CLUSTER_SUBJECTS = {
  101: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  102: ['Mathematics', 'Physics', 'Chemistry', 'Geography'],
  103: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  104: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  105: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  106: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  107: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  108: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  109: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  110: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  111: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  112: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  113: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  114: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  115: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  116: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  117: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  118: ['Mathematics', 'Physics', 'Chemistry', 'Biology']
}

const CLUSTER_NAMES = {
  101: 'Engineering & Technology',
  102: 'Architecture & Building',
  103: 'Health Sciences',
  104: 'Applied Sciences',
  105: 'Pure Sciences',
  106: 'Computing & IT',
  107: 'Education (Science)',
  108: 'Education (Arts)',
  109: 'Law',
  110: 'Business & Economics',
  111: 'Hospitality & Tourism',
  112: 'Arts & Humanities',
  113: 'Social Sciences',
  114: 'Environmental Studies',
  115: 'Agriculture & Related',
  116: 'Veterinary Medicine',
  117: 'Nursing & Midwifery',
  118: 'Education (Technical)'
}

export default function ClusterCalculator() {
  const [grades, setGrades] = useState(() => {
    try {
      const saved = localStorage.getItem('cluster_calculator_grades')
      return saved ? JSON.parse(saved) : {}
    } catch { return {} }
  })
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    localStorage.setItem('cluster_calculator_grades', JSON.stringify(grades))
    setSaved(false)
  }, [grades])

  const filledCount = useMemo(() => Object.values(grades).filter(v => v).length, [grades])
  const compulsoryFilled = useMemo(() => ['Mathematics', 'English', 'Kiswahili'].every(s => grades[s]), [grades])
  const canCalculate = filledCount >= 7 && compulsoryFilled

  const calculateAggregate = () => {
    const subjectPoints = {}
    Object.entries(grades).forEach(([subj, grade]) => {
      if (grade) subjectPoints[subj] = GRADE_POINTS[grade] || 0
    })

    const maths = subjectPoints['Mathematics'] || 0
    const eng = subjectPoints['English'] || 0
    const kisw = subjectPoints['Kiswahili'] || 0

    const bestLang = Math.max(eng, kisw)
    const otherPoints = Object.entries(subjectPoints)
      .filter(([s]) => !['Mathematics', 'English', 'Kiswahili'].includes(s))
      .map(([, p]) => p)
      .sort((a, b) => b - a)
      .slice(0, 5)
      .reduce((a, b) => a + b, 0)

    return maths + bestLang + otherPoints
  }

  const aggregate = useMemo(() => calculateAggregate(), [grades])

  const submit = async (e) => {
    e.preventDefault()
    if (!canCalculate) return

    setLoading(true)
    setError(null)
    setSaved(false)

    try {
      const named_points = {}
      Object.entries(grades).forEach(([k, v]) => { if (v) named_points[k] = GRADE_POINTS[v] || 0 })

      const r = await axios.post('/api/v1/clusters/calculate/', { named_points })
      const data = r.data.results || r.data || []
      setResults(data)

      const savedData = { grades, aggregate, cluster_points: data, timestamp: Date.now() }
      localStorage.setItem('cluster_calculator_last_result', JSON.stringify(savedData))
    } catch (err) {
      setError('Failed to calculate. Please check your connection and try again.')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const clearAll = () => {
    if (window.confirm('Clear all grades?')) {
      setGrades({})
      setResults([])
      localStorage.removeItem('cluster_calculator_grades')
      localStorage.removeItem('cluster_calculator_last_result')
    }
  }

  const loadSample = () => {
    const sample = {
      'Mathematics': 'A', 'English': 'B+', 'Kiswahili': 'B',
      'Biology': 'A-', 'Chemistry': 'A-', 'Physics': 'B+',
      'Geography': 'B', 'CRE': 'A'
    }
    setGrades(sample)
  }

  const getClusterColor = (points) => {
    if (!points) return 'secondary'
    if (points >= 42) return 'success'
    if (points >= 38) return 'primary'
    if (points >= 34) return 'info'
    if (points >= 30) return 'warning'
    return 'danger'
  }

  const sortedResults = useMemo(() => {
    return [...results].sort((a, b) => (b.cluster_points || 0) - (a.cluster_points || 0))
  }, [results])

  const topClusters = sortedResults.slice(0, 5)

  return (
    <div className="container py-4">
      <style>{`
        .grade-select { transition: all 0.2s; }
        .grade-select:focus { box-shadow: 0 0 0 0.2rem rgba(30,58,138,0.25); border-color: #1e3a8a; }
        .grade-select.has-value { background-color: #f0f9ff; border-color: #1e3a8a; font-weight: 600; }
        .subject-group { border: 1px solid #e2e8f0; border-radius: 0.75rem; padding: 1rem; background: #fafbfc; }
        .subject-group-title { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.5rem; }
        .subject-group-title::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--group-color); }
        .compulsory { --group-color: #dc2626; }
        .sciences { --group-color: #2563eb; }
        .humanities { --group-color: #16a34a; }
        .technical { --group-color: #7c3aed; }
        .result-card { transition: all 0.2s; border-left: 4px solid transparent; }
        .result-card:hover { transform: translateX(4px); box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        .result-card.top-3 { border-left-color: var(--cluster-color); }
        .cluster-points-badge { font-size: 1.5rem; font-weight: 800; font-variant-numeric: tabular-nums; }
        .aggregate-display { background: linear-gradient(135deg,#1e3a8a,#2563eb); color: white; }
        .quick-stat { background: white; border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1rem; text-align: center; }
      `}</style>

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h1 className="mb-1">KCSE Cluster Points Calculator</h1>
          <p className="text-muted mb-0">Enter your grades to calculate all 18 KUCCPS degree cluster points</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={loadSample} disabled={loading}><i className="fas fa-magic me-1"></i>Load Sample</button>
          <button className="btn btn-outline-danger btn-sm" onClick={clearAll} disabled={loading || filledCount === 0}><i className="fas fa-trash me-1"></i>Clear All</button>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <StatCard
            icon="fa-pen-to-square"
            value={filledCount}
            label="Grades Entered"
            color={filledCount >= 7 ? 'success' : filledCount >= 4 ? 'warning' : 'secondary'}
            trend={filledCount >= 7 ? 100 : 0}
            trendLabel={filledCount >= 7 ? 'Ready to calculate' : `${7 - filledCount} more needed`}
          />
        </div>
        <div className="col-md-4">
          <StatCard
            icon="fa-calculator"
            value={aggregate > 0 ? aggregate : '—'}
            label="KCSE Aggregate (84 max)"
            color={aggregate >= 60 ? 'success' : aggregate >= 40 ? 'warning' : 'secondary'}
          />
        </div>
        <div className="col-md-4">
          <StatCard
            icon="fa-layer-group"
            value={results.length}
            label="Clusters Calculated"
            color={results.length === 18 ? 'success' : results.length > 0 ? 'primary' : 'secondary'}
          />
        </div>
      </div>

      {error && <Alert variant="danger" dismissible onDismiss={() => setError(null)}>{error}</Alert>}

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0"><i className="fas fa-edit me-2 text-primary"></i>Enter Your KCSE Grades</h5>
              <span className="badge bg-light text-dark">{filledCount} / 46 subjects</span>
            </div>
            <div className="card-body">
              <form onSubmit={submit}>
                <div className="row g-3">
                  {Object.entries(SUBJECT_GROUPS).map(([groupName, subjects], gi) => {
                    const groupClass = groupName.toLowerCase().replace(/[^a-z]/g, '').replace('compulsory', 'compulsory').replace('sciences', 'sciences').replace('humanities', 'humanities').replace('technicalapplied', 'technical')
                    return (
                      <div className="col-12" key={groupName}>
                        <div className={`subject-group ${groupClass.toLowerCase()}`}>
                          <div className="subject-group-title">
                            {groupName}
                            <span className="ms-auto badge bg-light text-dark small">{subjects.filter(s => grades[s]).length} / {subjects.length}</span>
                          </div>
                          <div className="row g-2">
                            {subjects.map(s => (
                              <div className="col-6 col-md-4 col-lg-3" key={s}>
                                <label className="form-label small mb-1">{s} {['Mathematics', 'English', 'Kiswahili'].includes(s) && <span className="text-danger">*</span>}</label>
                                <select
                                  className={`form-select form-select-sm grade-select ${grades[s] ? 'has-value' : ''}`}
                                  value={grades[s] || ''}
                                  onChange={e => setGrades({ ...grades, [s]: e.target.value || undefined })}
                                  disabled={loading}
                                >
                                  {GRADES.map(g => <option key={g} value={g}>{g || '— Select —'}</option>)}
                                </select>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                  <div className="text-muted small">
                    <i className="fas fa-info-circle me-1"></i>
                    Minimum 7 subjects required (Mathematics, English/Kiswahili + 5 others)
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg px-5"
                    disabled={loading || !canCalculate}
                  >
                    {loading ? (
                      <>
                        <LoadingSpinner size="sm" className="me-2" /> Calculating...
                      </>
                    ) : (
                      'Calculate Cluster Points'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {results.length > 0 && (
            <div className="card shadow-sm">
              <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0"><i className="fas fa-chart-bar me-2 text-success"></i>Cluster Points Results</h5>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setShowDetails(!showDetails)}>
                    <i className={showDetails ? 'fas fa-compress-alt' : 'fas fa-expand-alt'} className="me-1"></i>
                    {showDetails ? 'Show Top 5' : 'Show All 18'}
                  </button>
                  <Link to="/career" className="btn btn-sm btn-primary"><i className="fas fa-bullseye me-1"></i>Find My Courses</Link>
                </div>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="ps-3">#</th>
                        <th>Cluster</th>
                        <th className="text-center">Points</th>
                        <th className="text-center">Status</th>
                        <th className="pe-3">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(showDetails ? sortedResults : topClusters).map((r, i) => {
                        const points = r.cluster_points || r.points || 0
                        const color = getClusterColor(points)
                        const clusterNum = r.cluster?.match(/\d+/) || r.cluster_number || i + 1
                        const name = r.cluster?.replace(/^\d+\s*/, '') || CLUSTER_NAMES[clusterNum] || `Cluster ${clusterNum}`
                        return (
                          <tr key={r.id || i} className={`result-card top-3`} style={{'--cluster-color': `var(--bs-${color})`}}>
                            <td className="ps-3 text-muted small">{i + 1}</td>
                            <td>
                              <div className="fw-medium small">{name}</div>
                              <div className="text-muted small">Cluster {clusterNum}</div>
                            </td>
                            <td className="text-center">
                              <span className={`cluster-points-badge text-${color}`}>{points.toFixed(1)}</span>
                            </td>
                            <td className="text-center">
                              <span className={`badge bg-${color} bg-opacity-10 text-${color}`}>
                                {points >= 42 ? 'Highly Competitive' : points >= 38 ? 'Competitive' : points >= 34 ? 'Moderate' : points >= 30 ? 'Accessible' : 'Low'}
                              </span>
                            </td>
                            <td className="pe-3">
                              <Link to={`/clusters/${clusterNum}`} className="btn btn-sm btn-outline-primary">View Courses</Link>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                {!showDetails && results.length > 5 && (
                  <div className="text-center py-3 border-top">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => setShowDetails(true)}>
                      Show all {results.length} clusters
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm mb-4 aggregate-display">
            <div className="card-body text-center p-4">
              <div className="text-white-50 small text-uppercase letter-spacing-wide mb-1">Your KCSE Aggregate</div>
              <div className="display-2 fw-bold mb-1">{aggregate}</div>
              <div className="text-white-50">Out of 84 maximum</div>
              <div className="progress mt-3" style={{height: 8, maxWidth: 200, margin: '0 auto'}}>
                <div className="progress-bar bg-white" role="progressbar" style={{width: `${Math.min(100, (aggregate/84)*100)}%`}} aria-valuenow={aggregate} aria-valuemin={0} aria-valuemax={84}></div>
              </div>
              <div className="mt-2 small text-white-50">
                Maths + Best Language + Top 5 Others = {aggregate}
              </div>
            </div>
          </div>

          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white">
              <h6 className="mb-0"><i className="fas fa-lightbulb me-2 text-warning"></i>How It Works</h6>
            </div>
            <div className="card-body">
              <ul className="small text-muted mb-0 ps-3">
                <li className="mb-2"><strong>Formula:</strong> 48 × √((Core Midpoints / 400) × (Aggregate / 84))</li>
                <li className="mb-2"><strong>Aggregate:</strong> Maths + Best(Eng/Kisw) + Next 5 best subjects</li>
                <li className="mb-2"><strong>Core Subjects:</strong> Best 4 subjects in each cluster (midpoint marks)</li>
                <li className="mb-2"><strong>Cutoffs:</strong> Compare your points to course cutoffs for eligibility</li>
              </ul>
            </div>
          </div>

          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white">
              <h6 className="mb-0"><i className="fas fa-bookmark me-2 text-primary"></i>Quick Actions</h6>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/career" className="btn btn-primary"><i className="fas fa-bullseye me-2"></i>Find Courses I Qualify For</Link>
                <Link to="/courses" className="btn btn-outline-primary"><i className="fas fa-list me-2"></i>Browse All Courses</Link>
                <Link to="/institutions" className="btn btn-outline-secondary"><i className="fas fa-university me-2"></i>Explore Institutions</Link>
                <Link to="/clusters" className="btn btn-outline-info"><i className="fas fa-layer-group me-2"></i>View All 18 Clusters</Link>
              </div>
            </div>
          </div>

          {results.length > 0 && (
            <div className="card shadow-sm">
              <div className="card-header bg-white">
                <h6 className="mb-0"><i className="fas fa-trophy me-2 text-warning"></i>Top Matches</h6>
              </div>
              <div className="card-body p-0">
                <div className="list-group list-group-flush">
                  {topClusters.slice(0, 3).map((r, i) => {
                    const points = r.cluster_points || r.points || 0
                    const color = getClusterColor(points)
                    return (
                      <div className="list-group-item px-3 py-2" key={i}>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <div className="fw-medium small">{r.cluster?.replace(/^\d+\s*/, '') || `Cluster ${i+1}`}</div>
                            <small className="text-muted">Cluster {r.cluster?.match(/\d+/)?.[0] || i+1}</small>
                          </div>
                          <span className={`badge bg-${color} fs-6`}>{points.toFixed(1)}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}