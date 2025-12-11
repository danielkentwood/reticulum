import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
} from 'd3-force'
import type { GraphData, LayoutResult } from '../types/graph'
import type { LayoutOptions } from './layout-types'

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

  const nodes = data.nodes.map((node) => ({
    ...node,
    x: 0,
    y: 0,
  }))

  const links = data.edges.map((edge) => ({
    source: edge.source,
    target: edge.target,
    distance: options.linkDistance ?? 60,
    strength: edge.weight ? edge.weight * 0.1 : 0.1,
  }))

  const simulation = forceSimulation(nodes)
    .force(
      'link',
      forceLink(links)
        .id((d: any) => d.id)
        .distance((d) => d.distance ?? options.linkDistance ?? 60)
        .strength((d) => d.strength ?? 0.1),
    )
    .force('charge', forceManyBody().strength(options.chargeStrength ?? -80))
    .force('center', forceCenter(0, 0))
    .force('collision', forceCollide().radius((d: any) => (d.size ?? 6) * 1.2))
    .stop()

  const iterations = Math.max(options.iterations ?? 150, 50)
  simulation.tick(iterations)
  simulation.stop()

  const positionedNodes = nodes.map((node) => ({
    ...node,
    z: 0,
  }))

  const bounds = computeBounds(positionedNodes)
  
  // Normalize node positions first
  normalizeToViewport(positionedNodes, bounds, options.width, options.height)

  // Then calculate edge positions from normalized nodes
  const positionedEdges = data.edges.map((edge) => {
    const source = positionedNodes.find((n) => n.id === edge.source)
    const target = positionedNodes.find((n) => n.id === edge.target)
    return {
      ...edge,
      sourcePosition: { x: source?.x ?? 0, y: source?.y ?? 0, z: source?.z ?? 0 },
      targetPosition: { x: target?.x ?? 0, y: target?.y ?? 0, z: target?.z ?? 0 },
    }
  })

  const normalizedBounds = {
    minX: -options.width / 2,
    maxX: options.width / 2,
    minY: -options.height / 2,
    maxY: options.height / 2,
  }

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    bounds: normalizedBounds,
  }
}

function computeBounds(
  nodes: { x?: number; y?: number }[],
): { minX: number; maxX: number; minY: number; maxY: number } {
  let minX = Number.POSITIVE_INFINITY
  let maxX = Number.NEGATIVE_INFINITY
  let minY = Number.POSITIVE_INFINITY
  let maxY = Number.NEGATIVE_INFINITY

  for (const node of nodes) {
    minX = Math.min(minX, node.x ?? 0)
    maxX = Math.max(maxX, node.x ?? 0)
    minY = Math.min(minY, node.y ?? 0)
    maxY = Math.max(maxY, node.y ?? 0)
  }

  return { minX, maxX, minY, maxY }
}

function normalizeToViewport(
  nodes: any[],
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
  width: number,
  height: number,
) {
  const spanX = Math.max(bounds.maxX - bounds.minX, 1)
  const spanY = Math.max(bounds.maxY - bounds.minY, 1)

  for (const node of nodes) {
    node.x = ((node.x ?? 0 - bounds.minX) / spanX - 0.5) * width
    node.y = ((node.y ?? 0 - bounds.minY) / spanY - 0.5) * height
  }
}


