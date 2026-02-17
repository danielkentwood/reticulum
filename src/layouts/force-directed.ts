import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
} from 'd3-force'
import type { GraphData, LayoutResult } from '../types/graph'
import type { LayoutOptions } from './layout-types'
import { computeBounds, normalizeToViewport } from './layout-utils'
import { forceCrossingReduction } from './force-crossing-reduction'

interface SimNode {
  id: string
  x: number
  y: number
  size?: number
  [key: string]: unknown
}

interface SimLink {
  source: string | SimNode
  target: string | SimNode
  distance: number
  strength: number
}

export async function runForceDirectedLayout(
  data: GraphData,
  options: LayoutOptions,
): Promise<LayoutResult> {
  // Handle empty graph
  if (data.nodes.length === 0) {
    return {
      nodes: [],
      edges: [],
      bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0 },
    }
  }

  const nodeCount = data.nodes.length

  const nodes: SimNode[] = data.nodes.map((node) => ({
    ...node,
    x: 0,
    y: 0,
  }))

  // Scale link strength down for dense graphs so charge can push nodes apart
  const edgeCount = data.edges.length
  const linkStrengthScale = 1 / Math.max(1, Math.log2(Math.max(edgeCount, 1)))

  const baseLinkDistance = options.linkDistance ?? 60
  const linkDistanceScale = Math.max(1, Math.sqrt(nodeCount / 10))

  const links: SimLink[] = data.edges.map((edge) => ({
    source: edge.source,
    target: edge.target,
    distance: baseLinkDistance * linkDistanceScale,
    strength: (edge.weight ? edge.weight * 0.1 : 0.1) * linkStrengthScale,
  }))

  // Scale charge aggressively: more nodes need much stronger repulsion
  const baseCharge = options.chargeStrength ?? -80
  const chargeScale = Math.max(1, nodeCount / 10)
  const scaledCharge = baseCharge * chargeScale

  // Scale iterations for convergence with more nodes
  const baseIterations = options.iterations ?? 150
  const iterations = Math.min(
    Math.max(baseIterations, Math.floor(50 + nodeCount * 0.5)),
    600,
  )

  const linkForce = forceLink(links)
    .id((d) => (d as SimNode).id)
    .distance((d) => (d as SimLink).distance)
    .strength((d) => (d as SimLink).strength)

  const simulation = forceSimulation(nodes)
    .force('link', linkForce)
    .force('charge', forceManyBody().strength(scaledCharge))
    .force('center', forceCenter(0, 0))
    .force(
      'collision',
      forceCollide().radius((d) => ((d as SimNode).size ?? 6) * 4),
    )
    .stop()

  // Add crossing-reduction force when enabled
  if (options.minimizeCrossings) {
    // Run initial ticks to establish positions before crossing detection
    simulation.tick(Math.floor(iterations * 0.4))

    // Now add the crossing-reduction force with resolved links
    const resolvedLinks = links.map((link) => ({
      source: typeof link.source === 'string'
        ? nodes.find((n) => n.id === link.source)!
        : link.source,
      target: typeof link.target === 'string'
        ? nodes.find((n) => n.id === link.target)!
        : link.target,
    }))
    simulation.force('crossings', forceCrossingReduction(resolvedLinks, 0.5))

    // Run remaining iterations with crossing reduction active
    simulation.tick(Math.ceil(iterations * 0.6))
  } else {
    simulation.tick(iterations)
  }

  simulation.stop()

  const positionedNodes = nodes.map((node) => ({
    ...node,
    z: 0,
  }))

  const bounds = computeBounds(positionedNodes)
  const normalizedBounds = normalizeToViewport(
    positionedNodes,
    bounds,
    options.width,
    options.height,
  )

  // Calculate edge positions from normalized nodes
  const positionedEdges = data.edges.map((edge) => {
    const source = positionedNodes.find((n) => n.id === edge.source)
    const target = positionedNodes.find((n) => n.id === edge.target)
    return {
      ...edge,
      sourcePosition: { x: source?.x ?? 0, y: source?.y ?? 0, z: source?.z ?? 0 },
      targetPosition: { x: target?.x ?? 0, y: target?.y ?? 0, z: target?.z ?? 0 },
    }
  })

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    bounds: normalizedBounds,
  }
}
