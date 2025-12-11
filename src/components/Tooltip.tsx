import type { Node, Edge } from '../types/graph'

interface TooltipProps {
  node?: Node | null
  edge?: Edge | null
}

export function Tooltip({ node, edge }: TooltipProps) {
  if (!node && !edge) return null

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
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
            Click node again to close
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
          {/* Display other edge attributes */}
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
            Click edge again to close
          </div>
        </>
      )}
    </div>
  )
}

