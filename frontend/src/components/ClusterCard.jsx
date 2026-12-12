import { Link } from 'react-router-dom'

export default function ClusterCard({ cluster, onClick, points, showPoints = true }) {
  const subjectBadges = (cluster.subjects || []).slice(0, 4).map(s => (
    <span key={s} className="badge bg-light text-dark border me-1 small">{s}</span>
  ))

  return (
    <div
      className={`card cluster-card h-100 ${points ? 'has-points' : ''}`}
      onClick={onClick ? () => onClick(cluster) : undefined}
      style={{cursor: onClick ? 'pointer' : 'default'}}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="badge bg-primary">Cluster {cluster.kuccps_number}</span>
          {points !== undefined && showPoints && (
            <span className="badge bg-success fs-6">{points}</span>
          )}
        </div>

        <h6 className="card-title mb-2" style={{fontSize: '0.95rem'}}>
          <Link to={`/clusters/${cluster.slug}`} className="text-decoration-none text-dark stretched-link">
            {cluster.name}
          </Link>
        </h6>

        <p className="text-muted small mb-3" style={{minHeight: '2.5rem'}}>
          {cluster.description || 'KUCCPS degree cluster for university placement.'}
        </p>

        <div className="d-flex flex-wrap gap-1 mb-3" style={{minHeight: '1.5rem'}}>
          {subjectBadges}
          {cluster.subjects && cluster.subjects.length > 4 && (
            <span className="badge bg-light text-dark border small">+{cluster.subjects.length - 4} more</span>
          )}
        </div>

        <div className="d-flex gap-2">
          <Link to={`/clusters/${cluster.slug}`} className="btn btn-sm btn-outline-primary flex-grow-1 text-center">
            View Courses
          </Link>
          {points !== undefined && (
            <span className="badge bg-success fs-6 px-3 py-2">{points}</span>
          )}
        </div>
      </div>
    </div>
  )
}