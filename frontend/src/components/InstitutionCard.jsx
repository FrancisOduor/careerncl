import { Link } from 'react-router-dom'

export default function InstitutionCard({ institution, variant = 'default', onClick }) {
  const typeColors = {
    university: 'bg-primary',
    kmtc: 'bg-danger',
    tvet: 'bg-purple',
    ttc: 'bg-warning text-dark'
  }

  const typeIcons = {
    university: 'fa-university',
    kmtc: 'fa-heartbeat',
    tvet: 'fa-tools',
    ttc: 'fa-chalkboard-teacher'
  }

  const badgeColor = typeColors[institution.type?.toLowerCase()] || 'bg-secondary'
  const icon = typeIcons[institution.type?.toLowerCase()] || 'fa-building'

  return (
    <div
      className={`card institution-card h-100 ${variant === 'compact' ? 'institution-card-compact' : ''}`}
      onClick={onClick ? () => onClick(institution) : undefined}
      style={{cursor: onClick ? 'pointer' : 'default'}}
    >
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className={`badge ${badgeColor}`}>
            <i className={`fas ${icon} me-1`}></i>
            {institution.type}
          </span>
        </div>

        <h6 className="card-title mb-1" style={{fontSize: variant === 'compact' ? '0.9rem' : '1rem'}}>
          <Link to={`/institutions/${institution.slug}`} className="text-decoration-none text-dark stretched-link">
            {institution.name}
          </Link>
        </h6>

        <p className="text-muted small mb-2">
          <i className="fas fa-map-marker-alt me-1"></i>
          {institution.county}, {institution.town}
        </p>

        {institution.course_count && (
          <div className="mb-2">
            <span className="badge bg-light text-dark border">
              <i className="fas fa-book me-1"></i>{institution.course_count} courses
            </span>
          </div>
        )}

        {institution.cluster_specialties && institution.cluster_specialties.length > 0 && (
          <div className="d-flex flex-wrap gap-1 mb-3" style={{minHeight: '1.5rem', fontSize: '0.7rem'}}>
            {institution.cluster_specialties.slice(0, 3).map(c => (
              <span key={c} className="badge bg-light text-dark border">{c}</span>
            ))}
            {institution.cluster_specialties.length > 3 && (
              <span className="badge bg-light text-dark border">+{institution.cluster_specialties.length - 3}</span>
            )}
          </div>
        )}

        <div className="mt-auto pt-2 border-top">
          <Link to={`/institutions/${institution.slug}`} className="btn btn-sm btn-outline-primary w-100 text-center">
            View Courses
          </Link>
        </div>
      </div>
    </div>
  )
}