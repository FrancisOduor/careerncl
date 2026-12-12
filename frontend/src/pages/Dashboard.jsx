import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/client'
import { CourseCard, StatCard, LoadingSpinner, Alert } from '../components'

const QUICK_ACTIONS = [
  { icon: 'fa-bullseye', label: 'Find Courses', to: '/career', color: 'primary' },
  { icon: 'fa-calculator', label: 'Calculate Points', to: '/calculator', color: 'success' },
  { icon: 'fa-bookmark', label: 'Saved Courses', to: '/saved-courses', color: 'warning' },
  { icon: 'fa-list-check', label: 'My Shortlist', to: '/shortlist', color: 'info' },
  { icon: 'fa-user-tie', label: 'Career Profiles', to: '/career', color: 'purple' },
  { icon: 'fa-clipboard-question', label: 'Career Quiz', to: '/career', color: 'danger' }
]

const RECENT_ACTIVITY = [
  { icon: 'fa-book', text: 'Saved "BSc Nursing" to favorites', time: '2 hours ago', color: 'primary' },
  { icon: 'fa-calculator', text: 'Calculated cluster points', time: 'Yesterday', color: 'success' },
  { icon: 'fa-university', text: 'Viewed Kenyatta University courses', time: '2 days ago', color: 'info' },
  { icon: 'fa-brain', text: 'Asked CareerNext AI about nursing', time: '3 days ago', color: 'purple' }
]

export default function Dashboard() {
  const { user, isAuth } = useAuth()
  const [stats, setStats] = useState({
    savedCourses: 0,
    shortlistCount: 0,
    applications: 0,
    profileComplete: 0
  })
  const [savedCourses, setSavedCourses] = useState([])
  const [shortlist, setShortlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!isAuth) return
    fetchDashboardData()
  }, [isAuth])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [statsRes, savedRes, shortlistRes] = await Promise.all([
        api.get('/api/v1/accounts/dashboard-stats/').catch(() => ({ data: {} })),
        api.get('/api/v1/accounts/saved-courses/').catch(() => ({ data: { results: [] } })),
        api.get('/api/v1/accounts/shortlist/').catch(() => ({ data: { results: [] } }))
      ])
      setStats(prev => ({ ...prev, ...statsRes.data }))
      setSavedCourses(savedRes.data.results || savedRes.data || [])
      setShortlist(shortlistRes.data.results || shortlistRes.data || [])
    } catch (err) {
      setError('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const getProfileCompletion = () => {
    if (!user) return 0
    const fields = [
      user.first_name, user.last_name, user.phone, user.county,
      user.kcse_year, user.kcse_index, user.mean_grade
    ]
    const filled = fields.filter(f => f && f !== '').length
    return Math.round((filled / fields.length) * 100)
  }

  useEffect(() => {
    if (user) {
      setStats(prev => ({ ...prev, profileComplete: getProfileCompletion() }))
    }
  }, [user])

  if (!isAuth) {
    return (
      <div className="container py-5 text-center">
        <div className="card">
          <div className="card-body py-5">
            <i className="fas fa-lock fa-3x text-muted mb-3"></i>
            <h3>Please log in to view your dashboard</h3>
            <p className="text-muted">Access your saved courses, shortlist, and personalized recommendations.</p>
            <Link to="/login" className="btn btn-primary">Log In</Link>
            <Link to="/register" className="btn btn-outline-primary ms-2">Create Account</Link>
          </div>
        </div>
      </div>
    )
  }

  const userStats = [
    { icon: 'fa-bookmark', value: stats.savedCourses, label: 'Saved Courses', color: 'warning' },
    { icon: 'fa-list-check', value: stats.shortlistCount, label: 'Shortlisted', color: 'info' },
    { icon: 'fa-file-alt', value: stats.applications, label: 'Applications', color: 'primary' },
    { icon: 'fa-user-check', value: `${stats.profileComplete}%`, label: 'Profile Complete', color: 'success' }
  ]

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-0">Dashboard</h1>
          <p className="text-muted mb-0">Welcome back, {user?.first_name || 'Student'}!</p>
        </div>
        <Link to="/profile" className="btn btn-outline-primary"><i className="fas fa-user-edit me-1"></i>Edit Profile</Link>
      </div>

      {error && <Alert variant="danger" dismissible onDismiss={() => setError(null)}>{error}</Alert>}

      {loading ? (
        <div className="row g-3">
          {[1,2,3,4].map(i => (
            <div className="col-6 col-md-3" key={i}>
              <div className="card stat-card h-100">
                <div className="card-body"><LoadingSpinner size="sm" /></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="row g-3 mb-4">
            {userStats.map((s,i) => (
              <div className="col-6 col-md-3" key={i}>
                <StatCard {...s} />
              </div>
            ))}
          </div>

          <div className="card mb-4">
            <div className="card-header bg-transparent d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                {QUICK_ACTIONS.map((a,i) => (
                  <div className="col-6 col-md-4 col-lg-2" key={i}>
                    <Link to={a.to} className="text-decoration-none text-dark d-block h-100">
                      <div className={`card quick-action-card h-100 text-center p-3 ${a.color}-border-top`}>
                        <div className={`bg-${a.color}-subtle text-${a.color} rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2`} style={{width:48,height:48}}>
                          <i className={`fas ${a.icon} fa-lg`}></i>
                        </div>
                        <small className="fw-medium d-block">{a.label}</small>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="card h-100">
                <div className="card-header bg-transparent d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Saved Courses</h5>
                  {savedCourses.length > 0 && (
                    <Link to="/saved-courses" className="btn btn-sm btn-outline-primary">View All</Link>
                  )}
                </div>
                <div className="card-body">
                  {loading ? <LoadingSpinner text="Loading saved courses..." /> : savedCourses.length > 0 ? (
                    <div className="row g-3">
                      {savedCourses.slice(0, 6).map((course, i) => (
                        <div className="col-md-6" key={course.id || i}>
                          <CourseCard course={course} variant="compact" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-muted">
                      <i className="fas fa-bookmark fa-2x mb-2 d-block"></i>
                      <p className="mb-1">No saved courses yet</p>
                      <Link to="/career" className="btn btn-sm btn-outline-primary">Find courses to save</Link>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card h-100">
                <div className="card-header bg-transparent d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">My Shortlist</h5>
                  {shortlist.length > 0 && (
                    <Link to="/shortlist" className="btn btn-sm btn-outline-primary">View All</Link>
                  )}
                </div>
                <div className="card-body">
                  {shortlist.length > 0 ? (
                    <div className="list-group list-group-flush">
                      {shortlist.slice(0, 5).map((item, i) => (
                        <div className="list-group-item px-0 py-2" key={item.id || i}>
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <div className="fw-medium small">{item.course_name || item.name}</div>
                              <div className="text-muted small">{item.institution_name || item.institution}</div>
                            </div>
                            <span className="badge bg-primary">{item.pathway?.charAt(0).toUpperCase() + item.pathway?.slice(1)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-muted">
                      <i className="fas fa-list-check fa-2x mb-2 d-block"></i>
                      <p className="mb-1">Shortlist is empty</p>
                      <small>Add courses from search results</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4">
            <div className="col-lg-6">
              <div className="card">
                <div className="card-header bg-transparent">
                  <h5 className="mb-0">Recent Activity</h5>
                </div>
                <div className="card-body">
                  <div className="timeline">
                    {RECENT_ACTIVITY.map((a,i) => (
                      <div className="timeline-item d-flex gap-3 pb-3" key={i}>
                        <div className={`bg-${a.color}-subtle text-${a.color} rounded-circle d-flex align-items-center justify-content-center flex-shrink-0`} style={{width:36,height:36}}>
                          <i className={`fas ${a.icon} fa-sm`}></i>
                        </div>
                        <div className="flex-grow-1 pt-1">
                          <div className="small fw-medium">{a.text}</div>
                          <div className="text-muted small">{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-3">
                    <Link to="/activity" className="btn btn-sm btn-outline-secondary">View All Activity</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card">
                <div className="card-header bg-transparent">
                  <h5 className="mb-0">Profile Completion</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="small text-muted">Profile Complete</span>
                      <span className="small fw-bold">{stats.profileComplete}%</span>
                    </div>
                    <div className="progress" style={{height:8}}>
                      <div className="progress-bar bg-success" role="progressbar" style={{width:`${stats.profileComplete}%`}} aria-valuenow={stats.profileComplete} aria-valuemin={0} aria-valuemax={100}></div>
                    </div>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {!user?.phone && <span className="badge bg-warning text-dark"><i className="fas fa-phone me-1"></i>Add Phone</span>}
                    {!user?.county && <span className="badge bg-warning text-dark"><i className="fas fa-map-marker-alt me-1"></i>Add County</span>}
                    {!user?.kcse_year && <span className="badge bg-warning text-dark"><i className="fas fa-calendar me-1"></i>Add KCSE Year</span>}
                    {!user?.mean_grade && <span className="badge bg-warning text-dark"><i className="fas fa-grade me-1"></i>Add Mean Grade</span>}
                    {stats.profileComplete === 100 && <span className="badge bg-success"><i className="fas fa-check me-1"></i>Complete!</span>}
                  </div>
                  <Link to="/profile" className="btn btn-outline-primary btn-sm mt-3 w-100">Complete Your Profile</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4">
            <div className="col-12">
              <div className="card">
                <div className="card-header bg-transparent">
                  <h5 className="mb-0">Recommended Next Steps</h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-md-4">
                      <div className="card h-100 border-primary">
                        <div className="card-body text-center p-4">
                          <i className="fas fa-brain fa-2x text-primary mb-2"></i>
                          <h6>Take Career Quiz</h6>
                          <p className="text-muted small mb-3">Discover careers matching your personality</p>
                          <Link to="/career" className="btn btn-primary btn-sm">Start Quiz</Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="card h-100 border-success">
                        <div className="card-body text-center p-4">
                          <i className="fas fa-calculator fa-2x text-success mb-2"></i>
                          <h6>Calculate Cluster Points</h6>
                          <p className="text-muted small mb-3">Get your exact KUCCPS cluster points</p>
                          <Link to="/calculator" className="btn btn-success btn-sm">Calculate</Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="card h-100 border-info">
                        <div className="card-body text-center p-4">
                          <i className="fas fa-university fa-2x text-info mb-2"></i>
                          <h6>Explore Institutions</h6>
                          <p className="text-muted small mb-3">Browse 100+ universities, KMTCs, TVETs</p>
                          <Link to="/institutions" className="btn btn-info btn-sm">Browse</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}