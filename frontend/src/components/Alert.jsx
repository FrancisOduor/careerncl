export default function Alert({ variant = 'info', title, children, dismissible = false, onDismiss, className = '', icon }) {
  const icons = {
    success: 'fas fa-check-circle',
    danger: 'fas fa-exclamation-triangle',
    warning: 'fas fa-exclamation-circle',
    info: 'fas fa-info-circle',
    primary: 'fas fa-circle-info'
  }

  const defaultIcon = icons[variant] || icons.info
  const Icon = icon || defaultIcon

  const alertClass = `alert alert-${variant === 'danger' ? 'danger' : variant} alert-dismissible fade show ${className}`

  return (
    <div className={alertClass} role="alert">
      <div className="d-flex gap-2 align-items-start">
        <i className={`fas ${Icon} me-2 mt-0.5 flex-shrink-0`}></i>
        <div className="flex-grow-1">
          {title && <h6 className="alert-heading mb-1">{title}</h6>}
          <div>{children}</div>
        </div>
        {dismissible && (
          <button
            type="button"
            className="btn-close"
            onClick={onDismiss}
            aria-label="Close"
          />
        )}
      </div>
    </div>
  )
}

export function InlineAlert({ variant = 'info', children, className = '' }) {
  return <Alert variant={variant} className={`alert-sm py-2 ${className}`}>{children}</Alert>
}