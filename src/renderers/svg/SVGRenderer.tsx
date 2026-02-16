import type { PositionedNode, PositionedEdge, Theme, CustomizationConfig } from '../../types/graph'
import { SVGEdgeRenderer } from './SVGEdgeRenderer'
import { SVGNodeRenderer } from './SVGNodeRenderer'

interface SVGRendererProps {
  nodes: PositionedNode[]
  edges: PositionedEdge[]
  theme: Theme
  customization?: CustomizationConfig
  filterIdPrefix: string
  viewBoxWidth: number
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
}

export function SVGRenderer({
  nodes,
  edges,
  theme,
  customization,
  filterIdPrefix,
  viewBoxWidth,
  onNodeClick,
  onNodeHover,
  onEdgeClick,
  onEdgeHover,
}: SVGRendererProps) {
  return (
    <g>
      {/* Edges behind nodes */}
      <SVGEdgeRenderer
        edges={edges}
        theme={theme}
        customization={customization}
        filterIdPrefix={filterIdPrefix}
        onEdgeClick={onEdgeClick}
        onEdgeHover={onEdgeHover}
      />

      {/* Nodes on top */}
      <SVGNodeRenderer
        nodes={nodes}
        theme={theme}
        customization={customization}
        filterIdPrefix={filterIdPrefix}
        viewBoxWidth={viewBoxWidth}
        onNodeClick={onNodeClick}
        onNodeHover={onNodeHover}
      />
    </g>
  )
}
