import { useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type {
  LayoutResult,
  Theme,
  CustomizationConfig,
  ControlsConfig,
  PositionedNode,
  PositionedEdge,
} from '../types/graph'
import { WebGLRenderer } from '../renderers/webgl-renderer'
import { ScreenProjector } from './ScreenProjector'

interface GraphCanvasProps {
  layout: LayoutResult
  theme: Theme
  customization?: CustomizationConfig
  controls?: Partial<ControlsConfig>
  onNodeClick?: (node: PositionedNode) => void
  onNodeHover?: (node: PositionedNode | null) => void
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
  tooltipTarget3D?: { x: number; y: number; z?: number } | null
  tooltipPositionMode?: string
  width?: number | string
  height?: number | string
}

const DEFAULT_CONTROLS: ControlsConfig = {
  enableZoom: true,
  enablePan: true,
  enableDrag: false,
  zoomSpeed: 1.0,
  minZoom: 0.1,
  maxZoom: 10,
}

// Component to fit the graph in view on load
function CameraFitter({ layout }: { layout: LayoutResult }) {
  const { camera, controls, size } = useThree()
  const layoutSignature = useRef<string>('')

  useEffect(() => {
    if (!layout || !controls || layout.nodes.length === 0) return

    // Create a signature for the layout to detect changes
    const currentSignature = `${layout.nodes.length}-${layout.nodes[0]?.x}-${layout.nodes[0]?.y}`
    
    // Only re-fit if this is a new layout
    if (currentSignature === layoutSignature.current) return
    layoutSignature.current = currentSignature

    // Small delay to ensure controls are initialized
    const timer = setTimeout(() => {
      // Calculate actual min/max from node positions
      let minX = Infinity
      let maxX = -Infinity
      let minY = Infinity
      let maxY = -Infinity

      layout.nodes.forEach((node) => {
        minX = Math.min(minX, node.x)
        maxX = Math.max(maxX, node.x)
        minY = Math.min(minY, node.y)
        maxY = Math.max(maxY, node.y)
      })

      // Calculate the center of the actual node positions
      const centerX = (minX + maxX) / 2
      const centerY = (minY + maxY) / 2
      
      // Calculate the size needed to fit all nodes
      const graphWidth = maxX - minX
      const graphHeight = maxY - minY
      
      // Add padding (20% on each side = 40% total)
      const paddingFactor = 1.4
      const paddedWidth = graphWidth * paddingFactor
      const paddedHeight = graphHeight * paddingFactor
      
      // Calculate which dimension (width or height) is the limiting factor
      const canvasAspect = size.width / size.height
      const graphAspect = paddedWidth / paddedHeight
      
      let maxDimension
      if (graphAspect > canvasAspect) {
        // Width is the limiting factor
        maxDimension = paddedWidth
      } else {
        // Height is the limiting factor
        maxDimension = paddedHeight
      }
      
      // Calculate camera distance needed to fit the graph
      const fovRadians = (camera.fov * Math.PI) / 180
      const distance = (maxDimension / 2) / Math.tan(fovRadians / 2)
      
      console.log('Actual node bounds:', { minX, maxX, minY, maxY })
      console.log('Graph center:', { centerX, centerY })
      console.log('Graph size:', { graphWidth, graphHeight })
      console.log('Camera distance:', distance)
      
      // Set OrbitControls target to the center of the graph
      if ('target' in controls) {
        controls.target.set(centerX, centerY, 0)
      }
      
      // Set camera position at the center but pulled back on Z axis
      camera.position.set(centerX, centerY, distance)
      camera.lookAt(centerX, centerY, 0)
      camera.updateProjectionMatrix()
      
      // Update controls
      controls.update()
    }, 50)

    return () => clearTimeout(timer)
  }, [layout, camera, controls, size])

  return null
}

export function GraphCanvas({
  layout,
  theme,
  customization,
  controls: controlsConfig,
  onNodeClick,
  onNodeHover,
  onEdgeClick,
  onEdgeHover,
  tooltipTarget3D,
  tooltipPositionMode,
  width = '100%',
  height = '600px',
}: GraphCanvasProps) {
  const controls = { ...DEFAULT_CONTROLS, ...controlsConfig }

  return (
    <div style={{ width, height, background: theme.background.color, position: 'relative', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 800], fov: 50, near: 0.1, far: 5000 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={[theme.background.color]} />
        
        {/* Auto-fit camera to graph on load */}
        <CameraFitter layout={layout} />
        
        {/* Camera controls */}
        <OrbitControls
          enableZoom={controls.enableZoom}
          enablePan={controls.enablePan}
          enableRotate={false}
          enableDamping={false}
          zoomSpeed={controls.zoomSpeed}
          minZoom={controls.minZoom}
          maxZoom={controls.maxZoom}
          mouseButtons={{
            LEFT: 2,   // Pan with left mouse (when not clicking nodes)
            MIDDLE: 1, // Zoom with middle mouse
            RIGHT: 2,  // Pan with right mouse
          }}
          touches={{
            ONE: 2,    // Pan with one finger on touch
            TWO: 1,    // Zoom with two fingers
          }}
          screenSpacePanning={true}
          makeDefault
        />

        {/* Project tooltip target to screen space */}
        <ScreenProjector
          targetPosition={tooltipTarget3D ?? null}
          enabled={tooltipPositionMode === 'element'}
        />

        {/* Render graph */}
        <WebGLRenderer
          nodes={layout.nodes}
          edges={layout.edges}
          theme={theme}
          customization={customization}
          onNodeClick={onNodeClick}
          onNodeHover={onNodeHover}
          onEdgeClick={onEdgeClick}
          onEdgeHover={onEdgeHover}
        />
      </Canvas>
    </div>
  )
}

