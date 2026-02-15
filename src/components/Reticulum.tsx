import { useMemo, useRef, useState } from 'react'
import type { ReticulumProps, PositionedNode, PositionedEdge } from '../types/graph'
import { GraphCanvas } from './GraphCanvas'
import { SVGCanvas } from './SVGCanvas'
import { Tooltip } from './Tooltip'
import { normalizeGraphData } from '../utils/data-normalization'
import { resolveTheme } from '../themes'
import { useLayout } from '../hooks/useLayout'
import { useKeyboardNav } from '../hooks/useKeyboardNav'
import { useGraphStore } from '../store/graph-store'

export function Reticulum({
  data,
  theme: themeProp,
  layout: layoutAlgorithm,
  width = '100%',
  height = '600px',
  interactive = true,
  onNodeClick,
  onNodeHover,
  onEdgeClick,
  customization,
  controls,
  tooltip: tooltipConfig,
  renderer = 'auto',
  accessibility,
}: ReticulumProps) {
  const tooltipTrigger = tooltipConfig?.trigger ?? 'click'
  const tooltipPosition = tooltipConfig?.position ?? 'top-right'

  // Normalize input data
  const normalizedData = useMemo(() => {
    try {
      return normalizeGraphData(data)
    } catch (error) {
      console.error('Graph validation error:', error)
      return { nodes: [], edges: [] }
    }
  }, [data])

  // Resolve theme
  const theme = useMemo(() => resolveTheme(themeProp), [themeProp])

  // Convert dimensions to numbers
  const layoutWidth = useMemo(
    () => (typeof width === 'number' ? width : 800),
    [width],
  )
  const layoutHeight = useMemo(
    () => (typeof height === 'number' ? height : 600),
    [height],
  )

  // Calculate layout
  const { layout, loading, error } = useLayout(normalizedData, layoutAlgorithm, {
    width: layoutWidth,
    height: layoutHeight,
  })

  // State for tooltips
  const [tooltipNode, setTooltipNode] = useState<PositionedNode | null>(null)
  const [tooltipEdge, setTooltipEdge] = useState<PositionedEdge | null>(null)

  // Clear tooltip state when trigger mode changes (using ref to avoid setState in effect)
  const prevTriggerRef = useRef(tooltipTrigger)
  if (prevTriggerRef.current !== tooltipTrigger) {
    prevTriggerRef.current = tooltipTrigger
    if (tooltipNode) setTooltipNode(null)
    if (tooltipEdge) setTooltipEdge(null)
  }

  // Selection store
  const { toggleSelected, setHovered } = useGraphStore()

  // Keyboard navigation
  useKeyboardNav(layout?.nodes ?? [], interactive)

  // Event handlers
  const handleNodeClick = (node: PositionedNode) => {
    if (!interactive) return
    toggleSelected(node.id)
    if (tooltipTrigger === 'click') {
      setTooltipNode(tooltipNode?.id === node.id ? null : node)
      setTooltipEdge(null)
    }
    onNodeClick?.(node)
  }

  const handleNodeHover = (node: PositionedNode | null) => {
    if (!interactive) return
    setHovered(node?.id ?? null)
    if (tooltipTrigger === 'hover') {
      setTooltipNode(node)
      setTooltipEdge(null)
    }
    onNodeHover?.(node)
  }

  const handleEdgeClick = (edge: PositionedEdge) => {
    if (!interactive) return
    if (tooltipTrigger === 'click') {
      const edgeId = `${edge.source}-${edge.target}`
      const currentEdgeId = tooltipEdge ? `${tooltipEdge.source}-${tooltipEdge.target}` : null
      setTooltipEdge(edgeId === currentEdgeId ? null : edge)
      setTooltipNode(null)
    }
    onEdgeClick?.(edge)
  }

  const handleEdgeHover = (edge: PositionedEdge | null) => {
    if (!interactive) return
    if (tooltipTrigger === 'hover') {
      setTooltipEdge(edge)
      setTooltipNode(null)
    }
  }

  // Compute 3D target position for element-following tooltip
  let tooltipTarget3D: { x: number; y: number; z?: number } | null = null
  if (tooltipPosition === 'element') {
    if (tooltipNode) {
      tooltipTarget3D = { x: tooltipNode.x, y: tooltipNode.y, z: tooltipNode.z }
    } else if (tooltipEdge) {
      const sp = tooltipEdge.sourcePosition
      const tp = tooltipEdge.targetPosition
      tooltipTarget3D = {
        x: (sp.x + tp.x) / 2,
        y: (sp.y + tp.y) / 2,
        z: ((sp.z ?? 0) + (tp.z ?? 0)) / 2,
      }
    }
  }

  // Loading state
  if (loading) {
    return (
      <div
        style={{
          width,
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: theme.background.color,
          color: theme.palette.primary,
          fontFamily: 'sans-serif',
        }}
      >
        Loading layout...
      </div>
    )
  }

  // Error state
  if (error || !layout) {
    return (
      <div
        style={{
          width,
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: theme.background.color,
          color: theme.palette.accent,
          fontFamily: 'sans-serif',
        }}
      >
        {error || 'Failed to compute layout'}
      </div>
    )
  }

  return (
    <div
      style={{ position: 'relative', width, height }}
      role="img"
      aria-label={accessibility?.ariaLabel || 'Interactive graph visualization'}
      onClick={(e) => {
        if (tooltipTrigger === 'click' && e.target === e.currentTarget) {
          if (tooltipNode) setTooltipNode(null)
          if (tooltipEdge) setTooltipEdge(null)
        }
      }}
    >
      {renderer === 'svg' || (renderer === 'auto' && normalizedData.nodes.length <= 100) ? (
        <SVGCanvas
          layout={layout}
          theme={theme}
          customization={customization}
          controls={controls}
          onNodeClick={handleNodeClick}
          onNodeHover={handleNodeHover}
          onEdgeClick={handleEdgeClick}
          onEdgeHover={handleEdgeHover}
          tooltipTarget={tooltipTarget3D}
          tooltipPositionMode={tooltipPosition}
          width={width}
          height={height}
        />
      ) : (
        <GraphCanvas
          layout={layout}
          theme={theme}
          customization={customization}
          controls={controls}
          onNodeClick={handleNodeClick}
          onNodeHover={handleNodeHover}
          onEdgeClick={handleEdgeClick}
          onEdgeHover={handleEdgeHover}
          tooltipTarget3D={tooltipTarget3D}
          tooltipPositionMode={tooltipPosition}
          width={width}
          height={height}
        />
      )}

      {interactive && (
        <Tooltip
          node={tooltipNode}
          edge={tooltipEdge}
          trigger={tooltipTrigger}
          position={tooltipPosition}
        />
      )}
    </div>
  )
}
