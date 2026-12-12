export default function StatCard({ icon, value, label, color = 'primary', trend, trendLabel, onClick, className = '' }) {
  const colors = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
    info: 'bg-info',
    purple: 'bg-purple',
    teal: 'bg-teal',
    orange: 'bg-orange'
  }

  const bgColor = colors[color] || colors.primary

  return (
    <div className={`card stat-card h-100 ${className}`} onClick={onClick} style={{cursor: onClick ? 'pointer' : 'default'}}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start">
          <div className={`stat-icon ${bgColor}`}>
            <i className={`fas ${icon} fa-lg`}></i>
          </div>
          {trend !== undefined && (
            <div className={`badge ${trend >= 0 ? 'bg-success' : 'bg-danger'} rounded-pill`}>
              <i className={`fas ${trend >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'} me-1`}></i>
              {Math.abs(trend)}%
            </div>
          )}
        </div>

        <div className="mt-auto">
          <div className="stat-value fw-bold" style={{fontSize: '2rem', lineHeight: 1.2}}>{value}</div>
          <div className="stat-label text-muted small mt-1">{label}</div>
          {trendLabel && <div className="stat-trend text-muted small mt-1">{trendLabel}</div>}
        </div>
      </div>
    </div>
  )
}