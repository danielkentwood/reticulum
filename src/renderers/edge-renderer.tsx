import { useMemo, useState, useCallback } from 'react'
import { Line } from '@react-three/drei'
import { useFrame, type ThreeEvent, type ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'
import type { PositionedEdge, Theme, CustomizationConfig } from '../types/graph'
import { useGraphStore } from '../store/graph-store'

// Extend React JSX to include Three.js elements
declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends ThreeElements {}
  }
}

interface EdgeRendererProps {
  edges: PositionedEdge[]
  theme: Theme
  customization?: CustomizationConfig
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
}

export function EdgeRenderer({ edges, theme, customization, onEdgeClick, onEdgeHover }: EdgeRendererProps) {
  return (
    <group renderOrder={-1}>
      {edges.map((edge, index) => (
        <EdgeLine
          key={`${edge.source}-${edge.target}-${index}`}
          edge={edge}
          theme={theme}
          customization={customization}
          onEdgeClick={onEdgeClick}
          onEdgeHover={onEdgeHover}
        />
      ))}
    </group>
  )
}

interface EdgeLineProps {
  edge: PositionedEdge
  theme: Theme
  customization?: CustomizationConfig
  onEdgeClick?: (edge: PositionedEdge) => void
  onEdgeHover?: (edge: PositionedEdge | null) => void
}

function EdgeLine({ edge, theme, customization, onEdgeClick, onEdgeHover }: EdgeLineProps) {
  const [hovered, setHovered] = useState(false)
  
  // Get base width from theme or customization
  const baseWidth = customization?.edgeWidth?.(edge) ?? theme.edge.width
  
  const [animatedWidth, setAnimatedWidth] = useState(baseWidth)
  const [glowIntensity, setGlowIntensity] = useState(0)
  
  const { setHoveredEdge } = useGraphStore()
  
  const edgeId = `${edge.source}-${edge.target}`
  
  // Animate width and glow on hover
  useFrame((_, delta) => {
    const targetWidth = hovered ? baseWidth * 2 : baseWidth
    const targetGlow = hovered ? 1 : 0
    const lerpSpeed = 8
    
    setAnimatedWidth(prev => prev + (targetWidth - prev) * lerpSpeed * delta)
    setGlowIntensity(prev => prev + (targetGlow - prev) * lerpSpeed * delta)
  })

  const { points, curve } = useMemo(() => {
    const start = [
      edge.sourcePosition.x,
      edge.sourcePosition.y,
      edge.sourcePosition.z ?? 0,
    ] as [number, number, number]
    
    const end = [
      edge.targetPosition.x,
      edge.targetPosition.y,
      edge.targetPosition.z ?? 0,
    ] as [number, number, number]

    if (theme.edge.curved) {
      // Create a quadratic bezier curve for curved edges
      const startVec = new THREE.Vector3(...start)
      const endVec = new THREE.Vector3(...end)
      const midPoint = new THREE.Vector3().lerpVectors(startVec, endVec, 0.5)
      const perpendicular = new THREE.Vector3(
        -(endVec.y - startVec.y),
        endVec.x - startVec.x,
        0,
      ).normalize()
      const offset = midPoint.clone().add(perpendicular.multiplyScalar(20))

      const bezierCurve = new THREE.QuadraticBezierCurve3(startVec, offset, endVec)
      return {
        points: bezierCurve.getPoints(20).map(p => [p.x, p.y, p.z] as [number, number, number]),
        curve: bezierCurve,
      }
    }

    return { points: [start, end], curve: null }
  }, [edge, theme.edge.curved])
  
  // Calculate arrow position and rotation
  const arrowTransform = useMemo(() => {
    const targetPos = new THREE.Vector3(
      edge.targetPosition.x,
      edge.targetPosition.y,
      edge.targetPosition.z ?? 0
    )
    
    // Get the direction vector for the arrow
    let direction: THREE.Vector3
    
    if (curve) {
      // For curved edges, get tangent at the end
      const tangent = curve.getTangent(1)
      direction = tangent.normalize()
    } else {
      // For straight edges, calculate direction from source to target
      const sourcePos = new THREE.Vector3(
        edge.sourcePosition.x,
        edge.sourcePosition.y,
        edge.sourcePosition.z ?? 0
      )
      direction = targetPos.clone().sub(sourcePos).normalize()
    }
    
    // Position arrow slightly before the target node (to account for node size)
    // Adjust distance based on target node size if available
    const nodeRadius = 15 // Default node visual radius
    const arrowOffset = nodeRadius + 5 // Place arrow just outside the node
    const arrowPosition = targetPos.clone().sub(direction.clone().multiplyScalar(arrowOffset))
    
    // Calculate rotation to point arrow in the right direction
    const up = new THREE.Vector3(0, 0, 1)
    const quaternion = new THREE.Quaternion()
    quaternion.setFromUnitVectors(up, direction)
    
    return { position: arrowPosition, quaternion }
  }, [edge, curve])

  const customColor = customization?.edgeColor?.(edge)
  const baseColor = customColor || theme.palette.muted
  
  // Create glow color (brighter version of base color)
  const glowColor = useMemo(() => {
    const color = new THREE.Color(baseColor)
    return color.clone().lerp(new THREE.Color('#ffffff'), 0.5)
  }, [baseColor])
  
  // Interpolate between base and glow color
  const displayColor = useMemo(() => {
    const base = new THREE.Color(baseColor)
    const glow = glowColor
    return base.clone().lerp(glow, glowIntensity)
  }, [baseColor, glowColor, glowIntensity])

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

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    onEdgeClick?.(edge)
  }, [edge, onEdgeClick])

  // Create arrow geometry (flat triangle) - larger size
  const arrowGeometry = useMemo(() => {
    const baseSize = 18 // Increased from 8 to 14
    const arrowSize = baseSize + glowIntensity * 8
    
    // Create a triangular arrow shape
    const shape = new THREE.Shape()
    shape.moveTo(0, arrowSize) // Tip of arrow
    shape.lineTo(-arrowSize * 0.5, -arrowSize * 0.3) // Bottom left
    shape.lineTo(arrowSize * 0.5, -arrowSize * 0.3) // Bottom right
    shape.lineTo(0, arrowSize) // Back to tip
    
    const geometry = new THREE.ShapeGeometry(shape)
    
    // Rotate to align with Z-axis (default orientation)
    geometry.rotateX(Math.PI / 2)
    
    return geometry
  }, [glowIntensity])

  // Create invisible hit area tube geometry
  const hitAreaGeometry = useMemo(() => {
    const path = new THREE.CatmullRomCurve3(
      points.map(p => new THREE.Vector3(p[0], p[1], p[2]))
    )
    return new THREE.TubeGeometry(path, points.length, 10, 8, false)
  }, [points])

  return (
    <group>
      {/* Invisible wider hit area for easier hovering - using mesh tube */}
      <mesh
        geometry={hitAreaGeometry}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <meshBasicMaterial 
          transparent={true}
          opacity={0}
          depthWrite={false}
          colorWrite={false}
        />
      </mesh>
      
      {/* Visible edge line */}
      <Line
        points={points}
        color={displayColor}
        lineWidth={animatedWidth}
        opacity={theme.edge.opacity + (glowIntensity * 0.2)}
        transparent={true}
        renderOrder={-1}
      />
      
      {/* Arrowhead - flat triangle */}
      <mesh
        position={arrowTransform.position}
        quaternion={arrowTransform.quaternion}
        geometry={arrowGeometry}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <meshBasicMaterial 
          color={displayColor} 
          opacity={theme.edge.opacity + (glowIntensity * 0.2)}
          transparent={true}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

