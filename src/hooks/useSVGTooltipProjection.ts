import { useEffect, useRef } from 'react'
import type { ViewBox } from './useSVGPanZoom'
import { useGraphStore } from '../store/graph-store'

interface TooltipTarget {
  x: number
  y: number
}

const THRESHOLD = 0.5

export function useSVGTooltipProjection(
  svgRef: React.RefObject<SVGSVGElement | null>,
  viewBox: ViewBox,
  targetPosition: TooltipTarget | null,
  enabled: boolean,
) {
  const setTooltipScreenPosition = useGraphStore((s) => s.setTooltipScreenPosition)
  const lastPos = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!enabled || !targetPosition) {
      if (lastPos.current !== null) {
        lastPos.current = null
        setTooltipScreenPosition(null)
      }
      return
    }

    const svg = svgRef.current
    if (!svg) return

    const ctm = svg.getScreenCTM()
    if (!ctm) return

    // Layout coords → SVG coords (Y-flip)
    const svgX = targetPosition.x
    const svgY = -targetPosition.y

    // SVG coords → screen coords using CTM
    const screenX = ctm.a * svgX + ctm.c * svgY + ctm.e
    const screenY = ctm.b * svgX + ctm.d * svgY + ctm.f

    // Convert to position relative to SVG container
    const rect = svg.getBoundingClientRect()
    const x = screenX - rect.left
    const y = screenY - rect.top

    const prev = lastPos.current
    if (prev && Math.abs(prev.x - x) < THRESHOLD && Math.abs(prev.y - y) < THRESHOLD) {
      return
    }

    lastPos.current = { x, y }
    setTooltipScreenPosition({ x, y })
  }, [svgRef, viewBox, targetPosition, enabled, setTooltipScreenPosition])
}
