import { useMemo, useState } from 'react'
import type { ReticulumProps, Node, Edge } from '../types/graph'
import { GraphCanvas } from './GraphCanvas'
import { Tooltip } from './Tooltip'
import { normalizeGraphData } from '../utils/data-normalization'
import { resolveTheme } from '../themes'
import { useLayout } from '../hooks/useLayout'
import { useKeyboardNav } from '../hooks/useKeyboardNav'
import { useGraphStore } from '../store/graph-store'

const DEFAULT_ANIMATION = {
  enabled: true,
  speed: 1.0,
  particleEffects: false,
  edgePulse: false,
  layoutTransition: 500,
}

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
  animation,
  controls,
  accessibility,
}: ReticulumProps) {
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

  // Animation config
  const animationConfig = { ...DEFAULT_ANIMATION, ...animation }

  // State for tooltips (shown on click)
  const [tooltipNode, setTooltipNode] = useState<Node | null>(null)
  const [tooltipEdge, setTooltipEdge] = useState<Edge | null>(null)

  // Selection store
  const { toggleSelected, setHovered } = useGraphStore()

  // Keyboard navigation
  useKeyboardNav(layout?.nodes ?? [], interactive)

  // Event handlers
  const handleNodeClick = (node: Node) => {
    if (interactive) {
      toggleSelected(node.id)
      // Toggle tooltip: if clicking the same node, close it; otherwise show new tooltip
      setTooltipNode(tooltipNode?.id === node.id ? null : node)
      setTooltipEdge(null) // Clear edge tooltip when clicking a node
      onNodeClick?.(node)
    }
  }

  const handleNodeHover = (node: Node | null) => {
    if (interactive) {
      setHovered(node?.id ?? null)
      onNodeHover?.(node)
    }
  }

  const handleEdgeClick = (edge: Edge) => {
    if (interactive) {
      // Create edge ID for comparison
      const edgeId = `${edge.source}-${edge.target}`
      const currentEdgeId = tooltipEdge ? `${tooltipEdge.source}-${tooltipEdge.target}` : null
      
      // Toggle tooltip: if clicking the same edge, close it; otherwise show new tooltip
      setTooltipEdge(edgeId === currentEdgeId ? null : edge)
      setTooltipNode(null) // Clear node tooltip when clicking an edge
      onEdgeClick?.(edge)
    }
  }

  const handleEdgeHover = (edge: Edge | null) => {
    // Edge hover callback (currently not used for tooltip, but available for user)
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
        // Close tooltips when clicking on background (not on canvas content)
        if (e.target === e.currentTarget) {
          if (tooltipNode) setTooltipNode(null)
          if (tooltipEdge) setTooltipEdge(null)
        }
      }}
    >
      <GraphCanvas
        layout={layout}
        theme={theme}
        customization={customization}
        controls={controls}
        onNodeClick={handleNodeClick}
        onNodeHover={handleNodeHover}
        onEdgeClick={handleEdgeClick}
        onEdgeHover={handleEdgeHover}
        width={width}
        height={height}
      />

      {interactive && <Tooltip node={tooltipNode} edge={tooltipEdge} />}
    </div>
  )
}

