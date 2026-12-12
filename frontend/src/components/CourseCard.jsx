import { Link } from 'react-router-dom'

export default function CourseCard({ course, variant = 'default', onSave, saved = false }) {
  const cutoff = course.cutoff_points !== null && course.cutoff_points !== undefined
  const cutoffDisplay = cutoff ? `${course.cutoff_points}` : '—'
  const cutoffLabel = cutoff ? 'Cutoff' : 'Open'

  return (
    <div className={`card course-card h-100 ${variant === 'compact' ? 'course-card-compact' : ''}`}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className={`badge ${course.institution_type === 'university' ? 'bg-primary' : course.institution_type === 'kmtc' ? 'bg-danger' : course.institution_type === 'tvet' ? 'bg-purple' : course.institution_type === 'ttc' ? 'bg-warning text-dark' : 'bg-secondary'}`}>
            {course.institution_type?.charAt(0).toUpperCase() + course.institution_type?.slice(1)}
          </span>
          {onSave && (
            <button
              className={`btn btn-sm ${saved ? 'btn-outline-success' : 'btn-outline-secondary'}`}
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSave(course.id); }}
              title={saved ? 'Remove from saved' : 'Save course'}
            >
              <i className={saved ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
            </button>
          )}
        </div>

        <h6 className="card-title mb-1" style={{fontSize: variant === 'compact' ? '0.9rem' : '1rem'}}>
          <Link to={`/courses/${course.slug}`} className="text-decoration-none text-dark stretched-link">
            {course.name}
          </Link>
        </h6>

        <p className="text-muted small mb-2" style={{fontSize: variant === 'compact' ? '0.75rem' : '0.85rem'}}>
          <i className="fas fa-university me-1"></i>{course.institution_name}
          {course.campus && <span className="ms-2"><i className="fas fa-map-marker-alt me-1"></i>{course.campus}</span>}
        </p>

        <div className="d-flex flex-wrap gap-2 mb-3" style={{fontSize: '0.75rem'}}>
          {course.cluster_name && (
            <span className="badge bg-light text-dark border"><i className="fas fa-layer-group me-1"></i>{course.cluster_name}</span>
          )}
          {course.pathway && (
            <span className={`badge ${course.pathway === 'degree' ? 'bg-primary' : course.pathway === 'diploma' ? 'bg-success' : course.pathway === 'kmtc' ? 'bg-danger' : course.pathway === 'tvet' ? 'bg-purple' : 'bg-warning text-dark'}`}>
              {course.pathway.charAt(0).toUpperCase() + course.pathway.slice(1)}
            </span>
          )}
          {course.duration && (
            <span className="badge bg-light text-dark border"><i className="fas fa-clock me-1"></i>{course.duration}</span>
          )}
        </div>

        <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <span className={`badge ${cutoff ? 'bg-primary' : 'bg-success'} fs-6`}>
              {cutoffDisplay}
            </span>
            <small className="text-muted">{cutoffLabel}</small>
          </div>
          <Link to={`/courses/${course.slug}`} className="btn btn-sm btn-outline-primary">
            Details
          </Link>
        </div>
      </div>
    </div>
  )
}