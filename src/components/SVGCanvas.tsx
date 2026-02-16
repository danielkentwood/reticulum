import { useRef, useId } from 'react'
import type {
  LayoutResult,
  Theme,
  CustomizationConfig,
  ControlsConfig,
  PositionedNode,
  PositionedEdge,
  TooltipPosition,
} from '../types/graph'
import { SVGRenderer } from '../renderers/svg/SVGRenderer'
import { useSVGPanZoom } from '../hooks/useSVGPanZoom'
import { useSVGTooltipProjection } from '../hooks/useSVGTooltipProjection'

interface SVGCanvasProps {
  layout: LayoutResult
  theme: Theme
  customization?: CustomizationConfig
  controls?: Partial<ControlsConfig>
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
  tooltipTarget?: { x: number; y: number; z?: number } | null
  tooltipPositionMode?: TooltipPosition
  width?: number | string
  height?: number | string
}

export function SVGCanvas({
  layout,
  theme,
  customization,
  controls,
  onNodeClick,
  onNodeHover,
  onEdgeClick,
  onEdgeHover,
  tooltipTarget,
  tooltipPositionMode,
  width = '100%',
  height = '600px',
}: SVGCanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const instanceId = useId()
  const filterIdPrefix = `ret-${instanceId.replace(/:/g, '')}-`

  const { viewBox, handlers } = useSVGPanZoom(svgRef, layout, controls)

  // Tooltip projection
  const tooltipTargetXY = tooltipTarget
    ? { x: tooltipTarget.x, y: tooltipTarget.y }
    : null

  useSVGTooltipProjection(
    svgRef,
    viewBox,
    tooltipTargetXY,
    tooltipPositionMode === 'element',
  )

  const viewBoxStr = `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`

  return (
    <div
      style={{
        width,
        height,
        background: customization?.backgroundColor ?? theme.background.color,
        position: 'relative',
        zIndex: 0,
      }}
    >
      <svg
        ref={svgRef}
        viewBox={viewBoxStr}
        width="100%"
        height="100%"
        style={{ display: 'block' }}
        {...handlers}
      >
        <defs>
          {/* Node glow filter (constellation, neural) */}
          <filter
            id={`${filterIdPrefix}node-glow`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Edge glow filter */}
          <filter
            id={`${filterIdPrefix}edge-glow`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Text glow filter (neural theme) */}
          <filter
            id={`${filterIdPrefix}text-glow`}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Text shadow filter (minimal theme) */}
          <filter
            id={`${filterIdPrefix}text-shadow`}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feDropShadow dx="0.5" dy="0.5" stdDeviation="0.5" floodOpacity="0.15" />
          </filter>
        </defs>

        <SVGRenderer
          nodes={layout.nodes}
          edges={layout.edges}
          theme={theme}
          customization={customization}
          filterIdPrefix={filterIdPrefix}
          viewBoxWidth={viewBox.width}
          onNodeClick={onNodeClick}
          onNodeHover={onNodeHover}
          onEdgeClick={onEdgeClick}
          onEdgeHover={onEdgeHover}
        />
      </svg>
    </div>
  )
}
