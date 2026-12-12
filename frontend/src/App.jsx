import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Career from './pages/Career'
import Clusters from './pages/Clusters'
import ClusterDetail from './pages/ClusterDetail'
import Institutions from './pages/Institutions'
import InstitutionTypes from './pages/InstitutionTypes'
import InstitutionDetail from './pages/InstitutionDetail'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import ClusterCalculator from './pages/ClusterCalculator'
import Resources from './pages/Resources'
import FAQ from './pages/FAQ'
import SuccessStories from './pages/SuccessStories'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import SavedCourses from './pages/SavedCourses'
import Shortlist from './pages/Shortlist'
import Notifications from './pages/Notifications'
import Affiliates from './pages/Affiliates'
import About from './pages/About'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Contact from './pages/Contact'
import PasswordReset from './pages/PasswordReset'
import Dashboard from './pages/Dashboard'
import Payments from './pages/Payments'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import SiteFooter from './components/SiteFooter'

export default function App() {
  const { isAuth, logout } = useAuth()
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg site-navbar sticky-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src="/static/img/cn.jpeg" alt="CareerNext" height="38" style={{height:38,width:38,borderRadius:'50%',objectFit:'cover',padding:2,background:'#fff'}} />
            <span className="ms-2 fw-bold" style={{color:'#fff'}}>Career<span style={{color:'#16a34a',fontWeight:900}}>Next</span></span>
          </Link>
          <ul className="navbar-nav me-auto gap-0" style={{fontSize:'0.88rem'}}>
            <li className="nav-item"><Link className="nav-link px-2" to="/calculator">Calculator</Link></li>
            <li className="nav-item dropdown">
              <span className="nav-link dropdown-toggle px-2" data-bs-toggle="dropdown">Courses</span>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/courses"><i className="fas fa-list me-2 text-primary"></i>Browse Courses</Link></li>
                <li><Link className="dropdown-item" to="/calculator"><i className="fas fa-check-circle me-2 text-success"></i>My Eligible Courses</Link></li>
                <li><Link className="dropdown-item" to="/clusters"><i className="fas fa-layer-group me-2 text-info"></i>Clusters</Link></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <span className="nav-link dropdown-toggle px-2" data-bs-toggle="dropdown">Careers</span>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item fw-semibold" to="/career"><i className="fas fa-compass me-2 text-success"></i>Career Engine</Link></li>
                <li><Link className="dropdown-item" to="/career"><i className="fas fa-user-tie me-2 text-primary"></i>Career Profiles</Link></li>
                <li><Link className="dropdown-item" to="/career"><i className="fas fa-clipboard-question me-2 text-warning"></i>Career Quiz</Link></li>
              </ul>
            </li>
            <li className="nav-item"><Link className="nav-link px-2" to="/institutions">Institutions</Link></li>
            <li className="nav-item dropdown">
              <span className="nav-link dropdown-toggle px-2" data-bs-toggle="dropdown">More</span>
              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/mentors"><i className="bi bi-people-fill me-2 text-success"></i>Mentorship</Link></li>
                <li><Link className="dropdown-item" to="/resources"><i className="fas fa-newspaper me-2 text-info"></i>Articles & Tips</Link></li>
                <li><Link className="dropdown-item" to="/faq"><i className="fas fa-question-circle me-2 text-warning"></i>FAQ</Link></li>
                <li><Link className="dropdown-item" to="/about"><i className="fas fa-info-circle me-2 text-secondary"></i>About Us</Link></li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav align-items-center">
            {isAuth ? (
              <li className="nav-item"><button className="btn btn-link nav-link" onClick={logout}>Logout</button></li>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item ms-2"><Link className="btn btn-primary px-4 py-2 fw-semibold" to="/register">Get Started</Link></li>
              </>
            )}
          </ul>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career" element={<Career />} />
        <Route path="/clusters" element={<Clusters />} />
        <Route path="/clusters/:slug" element={<ClusterDetail />} />
        <Route path="/institutions" element={<Institutions />} />
        <Route path="/institutions/:slug" element={<InstitutionDetail />} />
        <Route path="/institution-types" element={<InstitutionTypes />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
        <Route path="/calculator" element={<ClusterCalculator />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/stories" element={<SuccessStories />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/saved-courses" element={<ProtectedRoute><SavedCourses /></ProtectedRoute>} />
        <Route path="/shortlist" element={<ProtectedRoute><Shortlist /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/affiliates" element={<ProtectedRoute><Affiliates /></ProtectedRoute>} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/password-reset" element={<PasswordReset />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/payments" element={<Payments />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
      <SiteFooter />
    </BrowserRouter>
  )
}