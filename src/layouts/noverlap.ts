import Graph from 'graphology'
import circular from 'graphology-layout/circular'
import forceAtlas2 from 'graphology-layout-forceatlas2'
import noverlap from 'graphology-layout-noverlap'
import type { GraphData, LayoutResult } from '../types/graph'
import type { LayoutOptions } from './layout-types'
import { computeBounds, normalizeToViewport } from './layout-utils'

/**
 * Noverlap layout pipeline: circular init -> ForceAtlas2 -> noverlap.
 *
 * Noverlap alone only removes node overlaps; it doesn't produce a
 * meaningful spatial arrangement. So we first run ForceAtlas2 to
 * establish structure, then apply noverlap to clean up overlaps.
 */
export async function runNoverlapLayout(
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
    if (!graph.hasEdge(edge.source, edge.target)) {
      graph.addEdge(edge.source, edge.target, {
        weight: edge.weight ?? 1,
      })
    }
  }

  // Step 1: Initialize positions with circular layout
  circular.assign(graph)

  // Step 2: Run ForceAtlas2 to establish spatial structure
  const inferredSettings = forceAtlas2.inferSettings(graph)
  forceAtlas2.assign(graph, {
    iterations: options.forceAtlas2Iterations ?? 80,
    settings: {
      ...inferredSettings,
      ...options.forceAtlas2Settings,
    },
  })

  // Step 3: Apply noverlap to remove node overlaps
  noverlap.assign(graph, {
    maxIterations: options.noverlapMaxIterations ?? 200,
    settings: {
      margin: 5,
      ratio: 1.0,
      speed: 3,
      ...options.noverlapSettings,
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
