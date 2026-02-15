import { useState, useCallback, useRef } from 'react'
import type { LayoutResult, ControlsConfig } from '../types/graph'

export interface ViewBox {
  x: number
  y: number
  width: number
  height: number
}

interface PanZoomHandlers {
  onMouseDown: (e: React.MouseEvent<SVGSVGElement>) => void
  onMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void
  onMouseUp: (e: React.MouseEvent<SVGSVGElement>) => void
  onMouseLeave: (e: React.MouseEvent<SVGSVGElement>) => void
  onWheel: (e: React.WheelEvent<SVGSVGElement>) => void
  onTouchStart: (e: React.TouchEvent<SVGSVGElement>) => void
  onTouchMove: (e: React.TouchEvent<SVGSVGElement>) => void
  onTouchEnd: (e: React.TouchEvent<SVGSVGElement>) => void
}

interface UseSVGPanZoomResult {
  viewBox: ViewBox
  handlers: PanZoomHandlers
}

const DEFAULT_CONTROLS: ControlsConfig = {
  enableZoom: true,
  enablePan: true,
  enableDrag: false,
  zoomSpeed: 1.0,
  minZoom: 0.1,
  maxZoom: 10,
}

function computeInitialViewBox(layout: LayoutResult): ViewBox {
  const { minX, maxX, minY, maxY } = layout.bounds
  const graphWidth = maxX - minX
  const graphHeight = maxY - minY
  const paddingFactor = 1.4

  const paddedWidth = Math.max(graphWidth * paddingFactor, 100)
  const paddedHeight = Math.max(graphHeight * paddingFactor, 100)

  const centerX = (minX + maxX) / 2
  const centerY = (minY + maxY) / 2

  // Flip Y: layout is Y-up, SVG is Y-down. Negate centerY.
  return {
    x: centerX - paddedWidth / 2,
    y: -centerY - paddedHeight / 2,
    width: paddedWidth,
    height: paddedHeight,
  }
}

export function useSVGPanZoom(
  svgRef: React.RefObject<SVGSVGElement | null>,
  layout: LayoutResult,
  controls?: Partial<ControlsConfig>,
): UseSVGPanZoomResult {
  const cfg = { ...DEFAULT_CONTROLS, ...controls }

  // Compute a signature to detect layout changes
  const layoutSig = layout.nodes.length > 0
    ? `${layout.nodes.length}-${layout.nodes[0]?.x.toFixed(1)}-${layout.nodes[0]?.y.toFixed(1)}`
    : ''

  // Track viewBox and the layout signature it was computed from together,
  // so we can reset the viewBox when the layout changes.
  const [viewBoxState, setViewBoxState] = useState(() => ({
    viewBox: computeInitialViewBox(layout),
    sig: layoutSig,
  }))

  // When layout signature changes, reset to fit the new layout
  if (layoutSig !== '' && layoutSig !== viewBoxState.sig) {
    const newVB = computeInitialViewBox(layout)
    setViewBoxState({ viewBox: newVB, sig: layoutSig })
  }

  const viewBox = viewBoxState.viewBox
  const setViewBox = useCallback(
    (updater: ViewBox | ((prev: ViewBox) => ViewBox)) => {
      setViewBoxState((prev) => ({
        ...prev,
        viewBox: typeof updater === 'function' ? updater(prev.viewBox) : updater,
      }))
    },
    [],
  )

  // Track initial viewBox size for zoom clamping
  const initialViewBoxSize = useRef<number>(viewBox.width)

  // Pan state
  const isPanning = useRef(false)
  const panStart = useRef({ x: 0, y: 0 })
  const panViewBoxStart = useRef<ViewBox>({ x: 0, y: 0, width: 0, height: 0 })

  // Touch state
  const lastTouchDistance = useRef<number | null>(null)
  const lastTouchCenter = useRef<{ x: number; y: number } | null>(null)

  const screenToSVG = useCallback(
    (screenX: number, screenY: number): { x: number; y: number } => {
      const svg = svgRef.current
      if (!svg) return { x: screenX, y: screenY }
      const ctm = svg.getScreenCTM()
      if (!ctm) return { x: screenX, y: screenY }
      const inv = ctm.inverse()
      return {
        x: inv.a * screenX + inv.c * screenY + inv.e,
        y: inv.b * screenX + inv.d * screenY + inv.f,
      }
    },
    [svgRef],
  )

  const onMouseDown = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (!cfg.enablePan) return
      // Only pan on left-click or middle-click on the SVG background
      if (e.button !== 0 && e.button !== 1) return
      isPanning.current = true
      panStart.current = { x: e.clientX, y: e.clientY }
      panViewBoxStart.current = { ...viewBox }
    },
    [cfg.enablePan, viewBox],
  )

  const onMouseMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (!isPanning.current) return
      const svg = svgRef.current
      if (!svg) return

      const rect = svg.getBoundingClientRect()
      const scaleX = viewBox.width / rect.width
      const scaleY = viewBox.height / rect.height

      const dx = (e.clientX - panStart.current.x) * scaleX
      const dy = (e.clientY - panStart.current.y) * scaleY

      setViewBox({
        ...panViewBoxStart.current,
        x: panViewBoxStart.current.x - dx,
        y: panViewBoxStart.current.y - dy,
      })
    },
    [svgRef, viewBox.width, viewBox.height, setViewBox],
  )

  const onMouseUp = useCallback(() => {
    isPanning.current = false
  }, [])

  const onMouseLeave = useCallback(() => {
    isPanning.current = false
  }, [])

  const onWheel = useCallback(
    (e: React.WheelEvent<SVGSVGElement>) => {
      if (!cfg.enableZoom) return
      e.preventDefault()

      const zoomFactor = e.deltaY > 0 ? 1.1 : 1 / 1.1
      const scaledFactor = Math.pow(zoomFactor, cfg.zoomSpeed)

      setViewBox((prev) => {
        const newWidth = prev.width * scaledFactor
        const newHeight = prev.height * scaledFactor

        // Clamp zoom: minZoom means most zoomed in, maxZoom means most zoomed out
        // expressed as ratio of initial viewBox size
        const minSize = initialViewBoxSize.current / cfg.maxZoom
        const maxSize = initialViewBoxSize.current / cfg.minZoom
        if (newWidth < minSize || newWidth > maxSize) return prev

        // Zoom toward cursor
        const svgPoint = screenToSVG(e.clientX, e.clientY)
        const ratioX = (svgPoint.x - prev.x) / prev.width
        const ratioY = (svgPoint.y - prev.y) / prev.height

        return {
          x: svgPoint.x - ratioX * newWidth,
          y: svgPoint.y - ratioY * newHeight,
          width: newWidth,
          height: newHeight,
        }
      })
    },
    [cfg.enableZoom, cfg.zoomSpeed, cfg.maxZoom, cfg.minZoom, screenToSVG, setViewBox],
  )

  const onTouchStart = useCallback(
    (e: React.TouchEvent<SVGSVGElement>) => {
      if (e.touches.length === 1 && cfg.enablePan) {
        isPanning.current = true
        panStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
        panViewBoxStart.current = { ...viewBox }
        lastTouchDistance.current = null
        lastTouchCenter.current = null
      } else if (e.touches.length === 2) {
        isPanning.current = false
        const dx = e.touches[1].clientX - e.touches[0].clientX
        const dy = e.touches[1].clientY - e.touches[0].clientY
        lastTouchDistance.current = Math.sqrt(dx * dx + dy * dy)
        lastTouchCenter.current = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
        }
      }
    },
    [cfg.enablePan, viewBox],
  )

  const onTouchMove = useCallback(
    (e: React.TouchEvent<SVGSVGElement>) => {
      if (e.touches.length === 1 && isPanning.current) {
        const svg = svgRef.current
        if (!svg) return
        const rect = svg.getBoundingClientRect()
        const scaleX = viewBox.width / rect.width
        const scaleY = viewBox.height / rect.height

        const dx = (e.touches[0].clientX - panStart.current.x) * scaleX
        const dy = (e.touches[0].clientY - panStart.current.y) * scaleY

        setViewBox({
          ...panViewBoxStart.current,
          x: panViewBoxStart.current.x - dx,
          y: panViewBoxStart.current.y - dy,
        })
      } else if (e.touches.length === 2 && cfg.enableZoom && lastTouchDistance.current !== null) {
        const dx = e.touches[1].clientX - e.touches[0].clientX
        const dy = e.touches[1].clientY - e.touches[0].clientY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const scaleFactor = lastTouchDistance.current / distance

        const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2
        const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2

        setViewBox((prev) => {
          const newWidth = prev.width * scaleFactor
          const newHeight = prev.height * scaleFactor

          const minSize = initialViewBoxSize.current / cfg.maxZoom
          const maxSize = initialViewBoxSize.current / cfg.minZoom
          if (newWidth < minSize || newWidth > maxSize) return prev

          const svgPoint = screenToSVG(centerX, centerY)
          const ratioX = (svgPoint.x - prev.x) / prev.width
          const ratioY = (svgPoint.y - prev.y) / prev.height

          return {
            x: svgPoint.x - ratioX * newWidth,
            y: svgPoint.y - ratioY * newHeight,
            width: newWidth,
            height: newHeight,
          }
        })

        lastTouchDistance.current = distance
        lastTouchCenter.current = { x: centerX, y: centerY }
      }
    },
    [svgRef, viewBox.width, viewBox.height, cfg.enableZoom, cfg.maxZoom, cfg.minZoom, screenToSVG, setViewBox],
  )

  const onTouchEnd = useCallback(() => {
    isPanning.current = false
    lastTouchDistance.current = null
    lastTouchCenter.current = null
  }, [])

  return {
    viewBox,
    handlers: {
      onMouseDown,
      onMouseMove,
      onMouseUp,
      onMouseLeave,
      onWheel,
      onTouchStart,
      onTouchMove,
      onTouchEnd,
    },
  }
}
