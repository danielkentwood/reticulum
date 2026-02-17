import Graph from 'graphology'
import circular from 'graphology-layout/circular'
import forceAtlas2 from 'graphology-layout-forceatlas2'
import type { GraphData, LayoutResult } from '../types/graph'
import type { LayoutOptions } from './layout-types'
import { computeBounds, normalizeToViewport } from './layout-utils'

export async function runForceAtlas2Layout(
  data: GraphData,
  options: LayoutOptions,
): Promise<LayoutResult> {
  if (data.nodes.length === 0) {
    return {
      nodes: [],
      edges: [],
      bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0 },
    }
  }

  const graph = new Graph()

  for (const node of data.nodes) {
    graph.addNode(node.id, { size: node.size ?? 10 })
  }

  for (const edge of data.edges) {
    // Avoid duplicate edges — graphology throws on multi-edges in a simple graph
    if (!graph.hasEdge(edge.source, edge.target)) {
      graph.addEdge(edge.source, edge.target, {
        weight: edge.weight ?? 1,
      })
    }
  }

  // Initialize positions with a circular layout (FA2 requires non-zero starting positions)
  circular.assign(graph)

  // Infer sensible settings from the graph structure, then allow user overrides
  const inferredSettings = forceAtlas2.inferSettings(graph)
  const iterations = options.forceAtlas2Iterations ?? 100

  forceAtlas2.assign(graph, {
    iterations,
    settings: {
      ...inferredSettings,
      ...options.forceAtlas2Settings,
    },
  })

  const positionedNodes = data.nodes.map((node) => {
    const attrs = graph.getNodeAttributes(node.id)
    return {
      ...node,
      x: attrs.x as number,
      y: attrs.y as number,
      z: 0,
    }
  })

  const bounds = computeBounds(positionedNodes)
  const normalizedBounds = normalizeToViewport(
    positionedNodes,
    bounds,
    options.width,
    options.height,
  )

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
