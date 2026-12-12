import { Link } from 'react-router-dom'

export default function CareerProfileCard({ career, variant = 'default', onClick }) {
  const categoryColors = {
    healthcare: 'bg-danger',
    engineering: 'bg-primary',
    education: 'bg-info',
    business: 'bg-success',
    technology: 'bg-purple',
    agriculture: 'bg-warning text-dark',
    hospitality: 'bg-orange',
    creative: 'bg-pink',
    public_service: 'bg-secondary'
  }

  const color = categoryColors[career.category] || 'bg-primary'

  return (
    <div
      className={`card career-profile-card h-100 ${variant === 'compact' ? 'career-card-compact' : ''}`}
      onClick={onClick ? () => onClick(career) : undefined}
      style={{cursor: onClick ? 'pointer' : 'default'}}
    >
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className={`badge ${color}`}>{career.category?.replace('_', ' ')}</span>
          {career.growth_rate !== undefined && (
            <span className={`badge ${career.growth_rate >= 0 ? 'bg-success' : 'bg-danger'}`}>
              <i className={`fas ${career.growth_rate >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'} me-1`}></i>
              {Math.abs(career.growth_rate)}%
            </span>
          )}
        </div>

        <h6 className="card-title mb-2" style={{fontSize: variant === 'compact' ? '0.9rem' : '1rem'}}>
          <Link to={`/career/profiles/${career.slug}`} className="text-decoration-none text-dark stretched-link">
            {career.title}
          </Link>
        </h6>

        <p className="text-muted small mb-3 flex-grow-1" style={{minHeight: variant === 'compact' ? '2.5rem' : '3.5rem'}}>
          {career.short_description || career.description?.slice(0, 120) + '...'}
        </p>

        <div className="d-flex flex-wrap gap-1 mb-3" style={{fontSize: '0.7rem'}}>
          {career.key_skills?.slice(0, 4).map(s => (
            <span key={s} className="badge bg-light text-dark border">{s}</span>
          ))}
          {career.key_skills && career.key_skills.length > 4 && (
            <span className="badge bg-light text-dark border">+{career.key_skills.length - 4}</span>
          )}
        </div>

        <div className="d-flex justify-content-between align-items-center mb-2 small text-muted">
          <span><i className="fas fa-money-bill-wave me-1"></i>KES {career.salary_min?.toLocaleString()} – {career.salary_max?.toLocaleString()}</span>
          {career.min_education && <span><i className="fas fa-graduation-cap me-1"></i>{career.min_education}</span>}
        </div>

        <div className="mt-auto pt-2 border-top">
          <Link to={`/career/profiles/${career.slug}`} className="btn btn-sm btn-outline-primary w-100 text-center">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  )
}