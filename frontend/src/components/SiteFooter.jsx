import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-3">
            <div className="footer-brand mb-2"><img src="/static/img/cn.jpeg" alt="CareerNext" height="36" style={{height:36,width:'auto',display:'block'}} /></div>
            <p className="small mb-3" style={{lineHeight:1.5}}>From KCSE to your dream career.<br/>Kenya's guide to KUCCPS placement.</p>
          </div>
          <div className="col-6 col-md-2">
            <span className="footer-col-title fw-bold d-block mb-2">Platform</span>
            <ul className="footer-links list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/calculator">Cluster Calculator</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/career">Careers</Link></li>
              <li><Link to="/institutions">Institutions</Link></li>
              <li><Link to="/mentors">Mentorship</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-2">
            <span className="footer-col-title fw-bold d-block mb-2">Resources</span>
            <ul className="footer-links list-unstyled">
              <li><Link to="/resources">Guides & PDFs</Link></li>
              <li><Link to="/resources">Articles</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/career">Career Quiz</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-2">
            <span className="footer-col-title fw-bold d-block mb-2">Company</span>
            <ul className="footer-links list-unstyled">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="col-6 col-md-3">
            <span className="footer-col-title fw-bold d-block mb-2">Account</span>
            <div className="footer-auth-cta">
              <p className="small mb-2">Track courses and build your shortlist.</p>
              <Link to="/register" className="btn btn-success btn-sm me-1">Register Now</Link>
              <Link to="/login" className="btn btn-outline-light btn-sm">Login</Link>
            </div>
          </div>
        </div>
        <hr style={{borderColor:'rgba(255,255,255,0.12)',margin:'1.5rem 0 1rem'}} />
        <p className="footer-disclaimer small mb-2">
          CareerNext is independent and <strong>not</strong> affiliated with the official KUCCPS student portal.
        </p>
        <div className="footer-bottom small">
          <span>&copy; {new Date().getFullYear()} CareerNext. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
