import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance } from '@react-three/drei'
import * as THREE from 'three'
import type { PositionedNode, Theme, CustomizationConfig } from '../types/graph'
import { useGraphStore } from '../store/graph-store'
import { NodeLabel } from '../components/NodeLabel'

interface NodeRendererProps {
  nodes: PositionedNode[]
  theme: Theme
  customization?: CustomizationConfig
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
}

export function NodeRenderer({
  nodes,
  theme,
  customization,
  onNodeClick,
  onNodeHover,
}: NodeRendererProps) {
  // Scale down node visual size for large graphs
  const sizeScale = Math.min(1, Math.pow(20 / nodes.length, 0.4))

  return (
    <>
      <Instances limit={nodes.length} renderOrder={1}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color={theme.palette.primary}
          emissive={theme.node.emissive || theme.palette.primary}
          emissiveIntensity={theme.node.emissiveIntensity ?? 0.3}
          opacity={theme.node.opacity}
          transparent
          depthWrite={true}
          depthTest={true}
        />
        {nodes.map((node) => (
          <NodeInstance
            key={node.id}
            node={node}
            theme={theme}
            customization={customization}
            sizeScale={sizeScale}
            onNodeClick={onNodeClick}
            onNodeHover={onNodeHover}
          />
        ))}
      </Instances>

      {/* Render labels */}
      {nodes.map((node) => (
        <NodeLabel key={`label-${node.id}`} node={node} theme={theme} />
      ))}
    </>
  )
}

interface NodeInstanceProps {
  node: PositionedNode
  theme: Theme
  customization?: CustomizationConfig
  sizeScale: number
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
}

function NodeInstance({
  node,
  theme,
  customization,
  sizeScale,
  onNodeClick,
  onNodeHover,
}: NodeInstanceProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const { selectedIds, hoveredId, focusId } = useGraphStore()

  const isSelected = selectedIds.has(node.id)
  const isHovered = hoveredId === node.id
  const isFocused = focusId === node.id

  // Apply customization, scaled by graph density
  const rawSize = customization?.nodeSize?.(node) ?? node.size ?? theme.node.baseSize
  const size = rawSize * sizeScale
  const scale = size * (isHovered ? 1.2 : 1.0)

  // Pulse animation for selected nodes
  useFrame((state) => {
    if (meshRef.current && (isSelected || isFocused) && theme.animation.pulse) {
      const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.1 + 1
      meshRef.current.scale.setScalar(scale * pulse)
    } else if (meshRef.current) {
      meshRef.current.scale.setScalar(scale)
    }
    
    // Gentle breathing animation for glow
    if (glowRef.current && theme.name === 'constellation') {
      const breath = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1
      glowRef.current.scale.setScalar(scale * 2 * breath)
    }
  })

  const customColor = customization?.nodeColor?.(node)
  const color = customColor || theme.palette.primary

  return (
    <>
      {/* Glow halo for constellation theme */}
      {theme.name === 'constellation' && (
        <mesh ref={glowRef} position={[node.x, node.y, node.z ?? 0]} renderOrder={0}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial
            color="#7dd3fc"
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>
      )}
      
      {/* Main node */}
      <Instance
        ref={meshRef}
        position={[node.x, node.y, node.z ?? 0]}
        scale={scale}
        color={isSelected || isFocused ? theme.palette.accent : color}
        onClick={(e) => {
          e.stopPropagation()
          onNodeClick?.(node)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
          onNodeHover?.(node)
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'default'
          onNodeHover?.(null)
        }}
      />
    </>
  )
}

