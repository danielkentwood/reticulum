/**
 * Custom d3-force that penalizes edge crossings by applying corrective
 * forces to nodes involved in crossing edges.
 *
 * For each pair of edges that cross, the force nudges the four endpoint
 * nodes away from the crossing point, encouraging the layout to
 * untangle overlapping edges.
 */

interface CrossingNode {
  index?: number
  x?: number
  y?: number
  vx?: number
  vy?: number
}

interface CrossingLink {
  source: CrossingNode
  target: CrossingNode
}

interface Segment {
  sx: number
  sy: number
  tx: number
  ty: number
  sourceNode: CrossingNode
  targetNode: CrossingNode
}

function segmentsIntersect(
  ax1: number, ay1: number, ax2: number, ay2: number,
  bx1: number, by1: number, bx2: number, by2: number,
): { x: number; y: number } | null {
  const dx1 = ax2 - ax1
  const dy1 = ay2 - ay1
  const dx2 = bx2 - bx1
  const dy2 = by2 - by1

  const denom = dx1 * dy2 - dy1 * dx2
  if (Math.abs(denom) < 1e-10) return null

  const t = ((bx1 - ax1) * dy2 - (by1 - ay1) * dx2) / denom
  const u = ((bx1 - ax1) * dy1 - (by1 - ay1) * dx1) / denom

  if (t > 0 && t < 1 && u > 0 && u < 1) {
    return {
      x: ax1 + t * dx1,
      y: ay1 + t * dy1,
    }
  }
  return null
}

export function forceCrossingReduction(
  links: CrossingLink[],
  strength = 0.3,
) {
  function force(alpha: number) {
    const segments: Segment[] = []
    for (const link of links) {
      const s = link.source
      const t = link.target
      if (s.x == null || s.y == null || t.x == null || t.y == null) continue
      segments.push({
        sx: s.x,
        sy: s.y,
        tx: t.x,
        ty: t.y,
        sourceNode: s,
        targetNode: t,
      })
    }

    const effectiveStrength = strength * alpha

    for (let i = 0; i < segments.length; i++) {
      for (let j = i + 1; j < segments.length; j++) {
        const a = segments[i]
        const b = segments[j]

        // Skip edges that share a node
        if (
          a.sourceNode === b.sourceNode ||
          a.sourceNode === b.targetNode ||
          a.targetNode === b.sourceNode ||
          a.targetNode === b.targetNode
        ) {
          continue
        }

        const crossing = segmentsIntersect(
          a.sx, a.sy, a.tx, a.ty,
          b.sx, b.sy, b.tx, b.ty,
        )

        if (crossing) {
          // Push each endpoint away from the crossing point
          applyRepulsion(a.sourceNode, crossing, effectiveStrength)
          applyRepulsion(a.targetNode, crossing, effectiveStrength)
          applyRepulsion(b.sourceNode, crossing, effectiveStrength)
          applyRepulsion(b.targetNode, crossing, effectiveStrength)
        }
      }
    }
  }

  function applyRepulsion(
    node: CrossingNode,
    point: { x: number; y: number },
    s: number,
  ) {
    if (node.x == null || node.y == null) return
    const dx = node.x - point.x
    const dy = node.y - point.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    if (dist < 1e-6) return

    const push = s / dist
    node.vx = (node.vx ?? 0) + dx * push
    node.vy = (node.vy ?? 0) + dy * push
  }

  // d3-force calls initialize() with the simulation's nodes array.
  // We access nodes through the links, so this is a no-op.
  force.initialize = () => {}

  return force
}
