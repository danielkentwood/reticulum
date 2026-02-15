import { useState, useCallback } from 'react'
import type { PositionedEdge, Theme, CustomizationConfig } from '../../types/graph'
import { useGraphStore } from '../../store/graph-store'
import {
  lerpColor,
  computeArrowhead,
  computeCurvedArrowhead,
  computeBezierControlPoint,
} from './svg-utils'

interface SVGEdgeRendererProps {
  edges: PositionedEdge[]
  theme: Theme
  customization?: CustomizationConfig
  filterIdPrefix: string
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
}

export function SVGEdgeRenderer({
  edges,
  theme,
  customization,
  filterIdPrefix,
  onEdgeClick,
  onEdgeHover,
}: SVGEdgeRendererProps) {
  return (
    <g>
      {edges.map((edge, index) => (
        <SVGEdge
          key={`${edge.source}-${edge.target}-${index}`}
          edge={edge}
          theme={theme}
          customization={customization}
          filterIdPrefix={filterIdPrefix}
          onEdgeClick={onEdgeClick}
          onEdgeHover={onEdgeHover}
        />
      ))}
    </g>
  )
}

interface SVGEdgeProps {
  edge: PositionedEdge
  theme: Theme
  customization?: CustomizationConfig
  filterIdPrefix: string
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
}

function SVGEdge({
  edge,
  theme,
  customization,
  filterIdPrefix,
  onEdgeClick,
  onEdgeHover,
}: SVGEdgeProps) {
  const [hovered, setHovered] = useState(false)
  const { setHoveredEdge } = useGraphStore()

  const edgeId = `${edge.source}-${edge.target}`

  const baseWidth = customization?.edgeWidth?.(edge) ?? theme.edge.width
  const customColor = customization?.edgeColor?.(edge)
  const baseColor = customColor ?? theme.palette.muted
  const edgeStyle = customization?.edgeStyle?.(edge) ?? 'solid'

  const displayWidth = hovered ? baseWidth * 2 : baseWidth
  const displayColor = hovered ? lerpColor(baseColor, '#ffffff', 0.5) : baseColor
  const displayOpacity = theme.edge.opacity + (hovered ? 0.2 : 0)

  // Y-flip: negate Y coordinates
  const sx = edge.sourcePosition.x
  const sy = -edge.sourcePosition.y
  const tx = edge.targetPosition.x
  const ty = -edge.targetPosition.y

  // Dash array
  let strokeDasharray: string | undefined
  if (edgeStyle === 'dashed') strokeDasharray = '8 4'
  else if (edgeStyle === 'dotted') strokeDasharray = '2 4'

  // Curved vs straight
  const isCurved = theme.edge.curved ?? false
  let pathD: string
  let controlPoint: { x: number; y: number } | undefined

  if (isCurved) {
    controlPoint = computeBezierControlPoint(
      { x: sx, y: sy },
      { x: tx, y: ty },
      20,
    )
    pathD = `M ${sx} ${sy} Q ${controlPoint.x} ${controlPoint.y} ${tx} ${ty}`
  } else {
    pathD = `M ${sx} ${sy} L ${tx} ${ty}`
  }

  // Arrowhead
  // Estimate target node radius (could be customized, but default is theme.node.baseSize)
  const targetNodeRadius = theme.node.baseSize
  const arrowBaseSize = 18
  const arrowSize = hovered ? 26 : arrowBaseSize

  const arrow = isCurved && controlPoint
    ? computeCurvedArrowhead(
        { x: sx, y: sy },
        { x: tx, y: ty },
        controlPoint,
        targetNodeRadius,
        arrowSize,
      )
    : computeArrowhead(
        { x: sx, y: sy },
        { x: tx, y: ty },
        targetNodeRadius,
        arrowSize,
      )

  // Hit area width: at least 10px for easy hovering
  const hitAreaWidth = Math.max(displayWidth * 4, 10)

  const edgeGlowFilter = hovered ? `url(#${filterIdPrefix}edge-glow)` : undefined

  const handlePointerEnter = useCallback(() => {
    setHovered(true)
    setHoveredEdge(edgeId)
    onEdgeHover?.(edge)
  }, [edge, edgeId, onEdgeHover, setHoveredEdge])

  const handlePointerLeave = useCallback(() => {
    setHovered(false)
    setHoveredEdge(null)
    onEdgeHover?.(null)
  }, [onEdgeHover, setHoveredEdge])

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onEdgeClick?.(edge)
    },
    [edge, onEdgeClick],
  )

  return (
    <g>
      {/* Invisible hit area */}
      <path
        d={pathD}
        stroke="transparent"
        strokeWidth={hitAreaWidth}
        fill="none"
        style={{ cursor: 'pointer' }}
        onMouseEnter={handlePointerEnter}
        onMouseLeave={handlePointerLeave}
        onClick={handleClick}
      />

      {/* Visible edge */}
      <path
        d={pathD}
        stroke={displayColor}
        strokeWidth={displayWidth}
        strokeDasharray={strokeDasharray}
        fill="none"
        opacity={displayOpacity}
        filter={edgeGlowFilter}
        pointerEvents="none"
        style={{
          transition: 'stroke-width 0.12s ease-out, stroke 0.12s ease-out, opacity 0.12s ease-out',
        }}
      />

      {/* Arrowhead */}
      <polygon
        points={arrow.points}
        fill={displayColor}
        opacity={displayOpacity}
        pointerEvents="none"
        style={{
          transition: 'fill 0.12s ease-out, opacity 0.12s ease-out',
        }}
      />
    </g>
  )
}
