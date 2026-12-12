export default function LoadingSpinner({ size = 'md', text, className = '', overlay = false }) {
  const sizes = {
    sm: { spinner: 'spinner-border spinner-border-sm', text: 'small' },
    md: { spinner: 'spinner-border', text: 'small' },
    lg: { spinner: 'spinner-border', style: {width: '3rem', height: '3rem'}, text: 'small' }
  }

  const config = sizes[size] || sizes.md

  const content = (
    <div className="d-flex flex-column align-items-center gap-2">
      <div className={config.spinner} role="status" style={config.style}>
        <span className="visually-hidden">Loading...</span>
      </div>
      {text && <span className={`text-muted ${config.text}`}>{text}</span>}
    </div>
  )

  if (overlay) {
    return (
      <div className={`position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center ${className}`} style={{background: 'rgba(255,255,255,0.8)', zIndex: 9999}}>
        <div className="bg-white p-4 rounded shadow">{content}</div>
      </div>
    )
  }

  return <div className={`d-flex justify-content-center ${className}`}>{content}</div>
}

export function InlineSpinner({ size = 'sm', className = '' }) {
  const sizes = {
    sm: 'spinner-border spinner-border-sm',
    md: 'spinner-border',
    lg: 'spinner-border'
  }
  return <span className={`${sizes[size]} ${className}`} role="status"><span className="visually-hidden">Loading...</span></span>
}

export function ButtonSpinner({ size = 'sm' }) {
  return <InlineSpinner size={size} className="me-1" />
}