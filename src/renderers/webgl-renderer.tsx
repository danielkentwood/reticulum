import type { PositionedNode, PositionedEdge, Theme, CustomizationConfig } from '../types/graph'
import { NodeRenderer } from './node-renderer'
import { EdgeRenderer } from './edge-renderer'

interface WebGLRendererProps {
  nodes: PositionedNode[]
  edges: PositionedEdge[]
  theme: Theme
  customization?: CustomizationConfig
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
}

export function WebGLRenderer({
  nodes,
  edges,
  theme,
  customization,
  onNodeClick,
  onNodeHover,
  onEdgeClick,
  onEdgeHover,
}: WebGLRendererProps) {
  return (
    <group>
      {/* Ambient lighting */}
      <ambientLight intensity={0.5} />
      
      {/* Directional light for depth */}
      <directionalLight position={[10, 10, 5]} intensity={0.5} />
      
      {/* Point light for highlights */}
      <pointLight position={[0, 0, 100]} intensity={0.3} />

      {/* Render edges first (behind nodes) */}
      <EdgeRenderer 
        edges={edges} 
        theme={theme} 
        customization={customization}
        onEdgeClick={onEdgeClick}
        onEdgeHover={onEdgeHover}
      />

      {/* Render nodes */}
      <NodeRenderer
        nodes={nodes}
        theme={theme}
        customization={customization}
        onNodeClick={onNodeClick}
        onNodeHover={onNodeHover}
      />
    </group>
  )
}

