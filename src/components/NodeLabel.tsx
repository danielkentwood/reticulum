import { Html } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import type { PositionedNode, Theme } from '../types/graph'

interface NodeLabelProps {
  node: PositionedNode
  theme: Theme
}

export function NodeLabel({ node, theme }: NodeLabelProps) {
  const { camera } = useThree()
  
  // Calculate if label should be visible based on zoom and node size
  const { isVisible, fontSize } = useMemo(() => {
    const nodeSize = node.size ?? theme.node.baseSize
    const cameraDistance = camera.position.z
    
    // Calculate effective node size on screen
    const effectiveSize = nodeSize / (cameraDistance / 800)
    
    // Larger nodes become visible at greater distances
    // Smaller nodes only visible when zoomed in closer
    const visibilityThreshold = 0.015 // Adjust this to control when labels appear
    const isVisible = effectiveSize > visibilityThreshold
    
    // Font size proportional to node size
    const baseFontSize = 12
    const fontSize = Math.max(10, Math.min(24, baseFontSize * (nodeSize / theme.node.baseSize)))
    
    return { isVisible, fontSize }
  }, [node.size, theme.node.baseSize, camera.position.z])

  if (!isVisible || !node.label) return null

  // Position label to the right of the node
  const labelOffset = (node.size ?? theme.node.baseSize) + 5

  return (
    <Html
      position={[node.x + labelOffset, node.y, node.z ?? 0]}
      center={false}
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
        color: theme.palette.primary,
        fontSize: `${fontSize}px`,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontWeight: '500',
        whiteSpace: 'nowrap',
        textShadow:
          theme.name === 'neural'
            ? '0 0 6px rgba(196, 132, 252, 0.6)'
            : theme.name === 'constellation'
            ? 'none'
            : '0 1px 2px rgba(0, 0, 0, 0.2)',
      }}
    >
      {node.label}
    </Html>
  )
}

