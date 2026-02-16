import type { PositionedNode, Theme, CustomizationConfig } from '../../types/graph'
import { useGraphStore } from '../../store/graph-store'
import { diamondPoints } from './svg-utils'

interface SVGNodeRendererProps {
  nodes: PositionedNode[]
  theme: Theme
  customization?: CustomizationConfig
  filterIdPrefix: string
  viewBoxWidth: number
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
}

export function SVGNodeRenderer({
  nodes,
  theme,
  customization,
  filterIdPrefix,
  viewBoxWidth,
  onNodeClick,
  onNodeHover,
}: SVGNodeRendererProps) {
  // Scale down visual size for large graphs
  const sizeScale = Math.min(1, Math.pow(20 / nodes.length, 0.4))

  return (
    <g>
      {nodes.map((node) => (
        <SVGNode
          key={node.id}
          node={node}
          theme={theme}
          customization={customization}
          filterIdPrefix={filterIdPrefix}
          viewBoxWidth={viewBoxWidth}
          sizeScale={sizeScale}
          onNodeClick={onNodeClick}
          onNodeHover={onNodeHover}
        />
      ))}
    </g>
  )
}

interface SVGNodeProps {
  node: PositionedNode
  theme: Theme
  customization?: CustomizationConfig
  filterIdPrefix: string
  viewBoxWidth: number
  sizeScale: number
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
}

function SVGNode({
  node,
  theme,
  customization,
  filterIdPrefix,
  viewBoxWidth,
  sizeScale,
  onNodeClick,
  onNodeHover,
}: SVGNodeProps) {
  const { selectedIds, hoveredId, focusId } = useGraphStore()

  const isSelected = selectedIds.has(node.id)
  const isHovered = hoveredId === node.id
  const isFocused = focusId === node.id

  const rawSize = customization?.nodeSize?.(node) ?? node.size ?? theme.node.baseSize
  const baseSize = rawSize * sizeScale
  const customColor = customization?.nodeColor?.(node)
  const color = isSelected || isFocused ? theme.palette.accent : (customColor ?? theme.palette.primary)
  const shape = customization?.nodeShape?.(node) ?? 'circle'

  const hasEmissive = theme.name === 'constellation' || theme.name === 'neural'
  const hasGlow = theme.name === 'constellation' || theme.name === 'neural'

  // Flip Y for SVG
  const cx = node.x
  const cy = -node.y

  // Label
  const customLabelColor = customization?.labelColor?.(node)
  const labelColor = customLabelColor ?? theme.palette.primary
  const baseFontSize = 12
  const fontScale = baseSize / theme.node.baseSize
  const fontSize = Math.min(Math.max(baseFontSize * fontScale, 10), 24)
  const labelOffset = baseSize + 5

  // Glow filter reference
  const nodeGlowFilter = hasEmissive ? `url(#${filterIdPrefix}node-glow)` : undefined
  const textGlowFilter = theme.name === 'neural' ? `url(#${filterIdPrefix}text-glow)` : undefined
  const textShadowFilter = theme.name === 'minimal' ? `url(#${filterIdPrefix}text-shadow)` : undefined

  // Scale factor for hover
  const hoverScale = isHovered ? 1.2 : 1

  // Pulse animation: only when selected/focused and theme has pulse
  const shouldPulse = (isSelected || isFocused) && theme.animation.pulse
  // Breathing animation for glow halo
  const shouldBreathe = theme.animation.breathing || theme.name === 'constellation'

  return (
    <g
      style={{ cursor: 'pointer' }}
      onClick={(e) => {
        e.stopPropagation()
        onNodeClick?.(node)
      }}
      onMouseEnter={() => onNodeHover?.(node)}
      onMouseLeave={() => onNodeHover?.(null)}
    >
      {/* Glow halo */}
      {hasGlow && (
        <circle
          cx={cx}
          cy={cy}
          r={baseSize * 2}
          fill={theme.palette.primary}
          opacity={0.15}
        >
          {shouldBreathe && (
            <animate
              attributeName="r"
              values={`${baseSize * 2 * 0.9};${baseSize * 2 * 1.1};${baseSize * 2 * 0.9}`}
              dur="3.14s"
              repeatCount="indefinite"
            />
          )}
        </circle>
      )}

      {/* Main shape */}
      {shape === 'circle' && (
        <circle
          cx={cx}
          cy={cy}
          r={baseSize * hoverScale}
          fill={color}
          opacity={theme.node.opacity}
          filter={nodeGlowFilter}
          style={{ transition: 'r 0.12s ease-out, fill 0.12s ease-out' }}
        >
          {shouldPulse && (
            <animate
              attributeName="r"
              values={`${baseSize * 0.9};${baseSize * 1.1};${baseSize * 0.9}`}
              dur="0.67s"
              repeatCount="indefinite"
            />
          )}
        </circle>
      )}

      {shape === 'square' && (
        <rect
          x={cx - baseSize * hoverScale}
          y={cy - baseSize * hoverScale}
          width={baseSize * 2 * hoverScale}
          height={baseSize * 2 * hoverScale}
          fill={color}
          opacity={theme.node.opacity}
          filter={nodeGlowFilter}
          style={{ transition: 'all 0.12s ease-out' }}
        />
      )}

      {shape === 'diamond' && (
        <polygon
          points={diamondPoints(baseSize * hoverScale)}
          fill={color}
          opacity={theme.node.opacity}
          filter={nodeGlowFilter}
          transform={`translate(${cx},${cy})`}
          style={{ transition: 'all 0.12s ease-out' }}
        />
      )}

      {/* Label — zoom-dependent visibility */}
      {node.label && (() => {
        const apparentPx = fontSize * 800 / viewBoxWidth
        const isInteractive = isSelected || isHovered || isFocused
        return (isInteractive || apparentPx >= 8) ? (
          <text
            x={cx + labelOffset}
            y={cy}
            fill={labelColor}
            fontSize={fontSize}
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight={500}
            dominantBaseline="central"
            pointerEvents="none"
            filter={textGlowFilter ?? textShadowFilter}
          >
            {node.label}
          </text>
        ) : null
      })()}
    </g>
  )
}
