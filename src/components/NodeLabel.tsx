import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useState } from 'react'
import type { PositionedNode, Theme } from '../types/graph'
import { useGraphStore } from '../store/graph-store'

interface NodeLabelProps {
  node: PositionedNode
  theme: Theme
}

export function NodeLabel({ node, theme }: NodeLabelProps) {
  const { selectedIds, hoveredId, focusId } = useGraphStore()
  const [isVisible, setIsVisible] = useState(false)

  const isInteractive = selectedIds.has(node.id) || hoveredId === node.id || focusId === node.id

  // Check visibility every frame based on actual camera distance
  useFrame(({ camera }) => {
    const nodeSize = node.size ?? theme.node.baseSize
    const cameraDistance = camera.position.z
    const effectiveSize = nodeSize / (cameraDistance / 800)
    const shouldShow = isInteractive || effectiveSize > 0.015
    if (shouldShow !== isVisible) {
      setIsVisible(shouldShow)
    }
  })

  if (!isVisible || !node.label) return null

  const nodeSize = node.size ?? theme.node.baseSize
  const baseFontSize = 12
  const fontSize = Math.max(10, Math.min(24, baseFontSize * (nodeSize / theme.node.baseSize)))
  const labelOffset = nodeSize + 5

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
