export type LayoutAlgorithm = 'force-directed' | 'forceatlas2' | 'noverlap'
export type ThemeName = 'constellation' | 'minimal' | 'neural'
export type RendererType = 'auto' | 'svg' | 'webgl'

export interface Node {
  id: string
  label?: string
  size?: number
  group?: string
  [key: string]: unknown
}

export interface Edge {
  source: string
  target: string
  weight?: number
  [key: string]: unknown
}

export interface GraphData {
  nodes: Node[]
  edges: Edge[]
}

export interface CustomizationConfig {
  nodeColor?: (node: Node) => string | undefined
  nodeSize?: (node: Node) => number | undefined
  nodeShape?: (node: Node) => 'circle' | 'square' | 'diamond' | undefined
  edgeColor?: (edge: Edge) => string | undefined
  edgeWidth?: (edge: Edge) => number | undefined
  edgeStyle?: (edge: Edge) => 'solid' | 'dashed' | 'dotted' | undefined
  labelColor?: (node: Node) => string | undefined
  labelSize?: (node: Node) => number | undefined
  backgroundColor?: string
}

export interface AnimationConfig {
  enabled: boolean
  speed: number
  particleEffects?: boolean
  edgePulse?: boolean
  layoutTransition?: number
}

export interface ControlsConfig {
  enableZoom: boolean
  enablePan: boolean
  enableDrag: boolean
  zoomSpeed: number
  minZoom: number
  maxZoom: number
}

export interface ThemeColorPalette {
  primary: string
  secondary: string
  background: string
  accent: string
  muted: string
}

export interface Theme {
  name: ThemeName | 'custom'
  palette: ThemeColorPalette
  node: {
    baseSize: number
    opacity: number
    emissive?: string
    emissiveIntensity?: number
    edgeGlow?: string
  }
  edge: {
    width: number
    opacity: number
    curved?: boolean
  }
  background: {
    color: string
  }
  animation: {
    pulse?: boolean
    breathing?: boolean
  }
}

export type TooltipTrigger = 'click' | 'hover'
export type TooltipPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'element'

export interface TooltipConfig {
  trigger?: TooltipTrigger
  position?: TooltipPosition
}

export interface ReticulumProps {
  data: GraphData
  theme: ThemeName | Theme
  layout: LayoutAlgorithm
  width?: number | string
  height?: number | string
  interactive?: boolean
  onNodeClick?: (node: Node) => void
  onNodeHover?: (node: Node | null) => void
  onEdgeClick?: (edge: Edge) => void
  customization?: CustomizationConfig
  animation?: AnimationConfig
  controls?: Partial<ControlsConfig>
  tooltip?: TooltipConfig
  renderer?: RendererType
  accessibility?: {
    ariaLabel?: string
  }
}

export interface PositionedNode extends Node {
  x: number
  y: number
  z?: number
}

export interface PositionedEdge extends Edge {
  sourcePosition: { x: number; y: number; z?: number }
  targetPosition: { x: number; y: number; z?: number }
}

export interface LayoutResult {
  nodes: PositionedNode[]
  edges: PositionedEdge[]
  bounds: { minX: number; maxX: number; minY: number; maxY: number }
}

