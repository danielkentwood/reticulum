/**
 * Linear interpolation between two hex colors.
 * Returns a hex string like '#rrggbb'.
 */
export function lerpColor(hex1: string, hex2: string, t: number): string {
  const r1 = parseInt(hex1.slice(1, 3), 16)
  const g1 = parseInt(hex1.slice(3, 5), 16)
  const b1 = parseInt(hex1.slice(5, 7), 16)

  const r2 = parseInt(hex2.slice(1, 3), 16)
  const g2 = parseInt(hex2.slice(3, 5), 16)
  const b2 = parseInt(hex2.slice(5, 7), 16)

  const r = Math.round(r1 + (r2 - r1) * t)
  const g = Math.round(g1 + (g2 - g1) * t)
  const b = Math.round(b1 + (b2 - b1) * t)

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

interface Point {
  x: number
  y: number
}

interface ArrowheadResult {
  points: string
  transform: string
}

/**
 * Compute arrowhead polygon points and transform for a straight edge.
 * Positions the arrow at the target node boundary, rotated to align with the edge direction.
 */
export function computeArrowhead(
  source: Point,
  target: Point,
  targetNodeRadius: number,
  arrowSize: number,
): ArrowheadResult {
  const dx = target.x - source.x
  const dy = target.y - source.y
  const len = Math.sqrt(dx * dx + dy * dy)
  if (len === 0) return { points: '0,0 0,0 0,0', transform: '' }

  const nx = dx / len
  const ny = dy / len

  // Arrow tip sits at target boundary
  const tipX = target.x - nx * targetNodeRadius
  const tipY = target.y - ny * targetNodeRadius

  // Arrow base perpendicular to direction
  const baseX = tipX - nx * arrowSize
  const baseY = tipY - ny * arrowSize
  const perpX = -ny * arrowSize * 0.5
  const perpY = nx * arrowSize * 0.5

  const p1 = `${tipX},${tipY}`
  const p2 = `${baseX - perpX},${baseY - perpY}`
  const p3 = `${baseX + perpX},${baseY + perpY}`

  return { points: `${p1} ${p2} ${p3}`, transform: '' }
}

/**
 * Compute arrowhead for a curved (quadratic bezier) edge.
 * Uses the tangent at t=1 for direction.
 */
export function computeCurvedArrowhead(
  source: Point,
  target: Point,
  controlPoint: Point,
  targetNodeRadius: number,
  arrowSize: number,
): ArrowheadResult {
  // Tangent at t=1 of quadratic bezier: 2*(P2 - P1) where P1=control, P2=target
  const tx = 2 * (target.x - controlPoint.x)
  const ty = 2 * (target.y - controlPoint.y)
  const tLen = Math.sqrt(tx * tx + ty * ty)
  if (tLen === 0) return computeArrowhead(source, target, targetNodeRadius, arrowSize)

  const nx = tx / tLen
  const ny = ty / tLen

  const tipX = target.x - nx * targetNodeRadius
  const tipY = target.y - ny * targetNodeRadius

  const baseX = tipX - nx * arrowSize
  const baseY = tipY - ny * arrowSize
  const perpX = -ny * arrowSize * 0.5
  const perpY = nx * arrowSize * 0.5

  const p1 = `${tipX},${tipY}`
  const p2 = `${baseX - perpX},${baseY - perpY}`
  const p3 = `${baseX + perpX},${baseY + perpY}`

  return { points: `${p1} ${p2} ${p3}`, transform: '' }
}

/**
 * Returns SVG polygon points string for a diamond shape centered at origin.
 */
export function diamondPoints(size: number): string {
  return `0,${-size} ${size},0 0,${size} ${-size},0`
}

/**
 * Compute a quadratic bezier control point perpendicular to the midpoint of source→target.
 */
export function computeBezierControlPoint(
  source: Point,
  target: Point,
  offset: number,
): Point {
  const mx = (source.x + target.x) / 2
  const my = (source.y + target.y) / 2

  const dx = target.x - source.x
  const dy = target.y - source.y
  const len = Math.sqrt(dx * dx + dy * dy)
  if (len === 0) return { x: mx, y: my }

  // Perpendicular direction
  const px = -dy / len
  const py = dx / len

  return {
    x: mx + px * offset,
    y: my + py * offset,
  }
}
