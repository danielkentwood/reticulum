import { useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useGraphStore } from '../store/graph-store'

interface ScreenProjectorProps {
  targetPosition: { x: number; y: number; z?: number } | null
  enabled: boolean
}

const THRESHOLD = 0.5

export function ScreenProjector({ targetPosition, enabled }: ScreenProjectorProps) {
  const { camera, size } = useThree()
  const setTooltipScreenPosition = useGraphStore((s) => s.setTooltipScreenPosition)
  const lastPos = useRef<{ x: number; y: number } | null>(null)
  const vec3 = useRef(new Vector3())

  useFrame(() => {
    if (!enabled || !targetPosition) {
      if (lastPos.current !== null) {
        lastPos.current = null
        setTooltipScreenPosition(null)
      }
      return
    }

    vec3.current.set(targetPosition.x, targetPosition.y, targetPosition.z ?? 0)
    vec3.current.project(camera)

    // Behind camera check
    if (vec3.current.z > 1) {
      if (lastPos.current !== null) {
        lastPos.current = null
        setTooltipScreenPosition(null)
      }
      return
    }

    const x = (vec3.current.x * 0.5 + 0.5) * size.width
    const y = (-vec3.current.y * 0.5 + 0.5) * size.height

    const prev = lastPos.current
    if (prev && Math.abs(prev.x - x) < THRESHOLD && Math.abs(prev.y - y) < THRESHOLD) {
      return
    }

    lastPos.current = { x, y }
    setTooltipScreenPosition({ x, y })
  })

  return null
}
