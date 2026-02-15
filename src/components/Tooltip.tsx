import type { Node, Edge, TooltipTrigger, TooltipPosition } from '../types/graph'
import { useGraphStore } from '../store/graph-store'

interface TooltipProps {
  node?: Node | null
  edge?: Edge | null
  trigger?: TooltipTrigger
  position?: TooltipPosition
}

function getPositionStyle(
  position: TooltipPosition,
  screenPos: { x: number; y: number } | null,
): React.CSSProperties {
  if (position === 'element') {
    if (!screenPos) return { display: 'none' }
    return {
      left: `${screenPos.x + 12}px`,
      top: `${screenPos.y - 12}px`,
    }
  }

  const offset = '20px'
  switch (position) {
    case 'top-left':
      return { top: offset, left: offset }
    case 'bottom-left':
      return { bottom: offset, left: offset }
    case 'bottom-right':
      return { bottom: offset, right: offset }
    case 'top-right':
    default:
      return { top: offset, right: offset }
  }
}

export function Tooltip({
  node,
  edge,
  trigger = 'click',
  position = 'top-right',
}: TooltipProps) {
  const tooltipScreenPosition = useGraphStore((s) => s.tooltipScreenPosition)

  if (!node && !edge) return null

  const positionStyle = getPositionStyle(position, tooltipScreenPosition)
  const dismissHint = trigger === 'hover' ? 'Move away to close' : 'Click again to close'

  return (
    <div
      style={{
        position: 'absolute',
        ...positionStyle,
        backgroundColor: '#000000',
        color: 'white',
        padding: '12px 16px',
        borderRadius: '8px',
        fontSize: '14px',
        pointerEvents: 'auto',
        zIndex: 1000,
        maxWidth: '250px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {node && (
        <>
          <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '16px' }}>
            {node.label || node.id}
          </div>
          {node.group && (
            <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '4px' }}>
              <strong>Group:</strong> {node.group}
            </div>
          )}
          {node.size !== undefined && (
            <div style={{ fontSize: '12px', opacity: 0.8 }}>
              <strong>Size:</strong> {node.size}
            </div>
          )}
          <div style={{
            marginTop: '8px',
            fontSize: '11px',
            opacity: 0.6,
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '8px'
          }}>
            {dismissHint}
          </div>
        </>
      )}

      {edge && (
        <>
          <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '16px' }}>
            Edge: {edge.source} → {edge.target}
          </div>
          {edge.label && (
            <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '4px' }}>
              <strong>Relationship:</strong> {edge.label}
            </div>
          )}
          {edge.weight !== undefined && (
            <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '4px' }}>
              <strong>Weight:</strong> {edge.weight}
            </div>
          )}
          {Object.entries(edge).filter(([key]) =>
            !['source', 'target', 'label', 'weight', 'sourcePosition', 'targetPosition'].includes(key)
          ).map(([key, value]) => (
            <div key={key} style={{ fontSize: '12px', opacity: 0.8, marginBottom: '4px' }}>
              <strong>{key}:</strong> {String(value)}
            </div>
          ))}
          <div style={{
            marginTop: '8px',
            fontSize: '11px',
            opacity: 0.6,
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '8px'
          }}>
            {dismissHint}
          </div>
        </>
      )}
    </div>
  )
}
