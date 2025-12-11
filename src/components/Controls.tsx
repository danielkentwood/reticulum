import type { CSSProperties } from 'react'

interface ControlsProps {
  onZoomIn?: () => void
  onZoomOut?: () => void
  onFitView?: () => void
  onResetLayout?: () => void
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

export function Controls({
  onZoomIn,
  onZoomOut,
  onFitView,
  onResetLayout,
  position = 'top-right',
}: ControlsProps) {
  const positionStyles: Record<string, CSSProperties> = {
    'top-left': { top: 16, left: 16 },
    'top-right': { top: 16, right: 16 },
    'bottom-left': { bottom: 16, left: 16 },
    'bottom-right': { bottom: 16, right: 16 },
  }

  const containerStyle: CSSProperties = {
    position: 'absolute',
    ...positionStyles[position],
    display: 'flex',
    gap: '8px',
    zIndex: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '8px',
    padding: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  }

  const buttonStyle: CSSProperties = {
    width: '36px',
    height: '36px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#ffffff',
    color: '#1f2937',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: 'bold',
    transition: 'all 0.2s',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  }

  return (
    <div style={containerStyle}>
      {onZoomIn && (
        <button
          style={buttonStyle}
          onClick={onZoomIn}
          title="Zoom In"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          +
        </button>
      )}
      {onZoomOut && (
        <button
          style={buttonStyle}
          onClick={onZoomOut}
          title="Zoom Out"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          −
        </button>
      )}
      {onFitView && (
        <button
          style={buttonStyle}
          onClick={onFitView}
          title="Fit to View"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          ⊡
        </button>
      )}
      {onResetLayout && (
        <button
          style={buttonStyle}
          onClick={onResetLayout}
          title="Reset Layout"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          ↻
        </button>
      )}
    </div>
  )
}

