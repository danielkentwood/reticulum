import ELK from 'elkjs/lib/elk.bundled.js'
import type { GraphData, LayoutResult } from '../types/graph'
import type { LayoutOptions } from './layout-types'
import { computeBounds, normalizeToViewport } from './layout-utils'

const elk = new ELK()

export async function runHierarchicalLayout(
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
  const densityScale = Math.max(1, Math.sqrt(nodeCount / 20))

  const elkGraph = {
    id: 'root',
    layoutOptions: {
      'elk.direction': options.layeringDirection ?? 'TB',
      'spacing.nodeNode': `${Math.round(40 * densityScale)}`,
      'spacing.edgeEdge': '20',
      'spacing.nodeNodeBetweenLayers': `${Math.round(60 * densityScale)}`,
    },
    children: data.nodes.map((node) => ({
      id: node.id,
      width: (node.size ?? 10) * 2,
      height: (node.size ?? 10) * 2,
    })),
    edges: data.edges.map((edge, index) => ({
      id: `e${index}`,
      sources: [edge.source],
      targets: [edge.target],
    })),
  }

  const result = await elk.layout(elkGraph)

  const positionedNodes =
    result.children?.map((child) => {
      const node = data.nodes.find((n) => n.id === child.id)
      return {
        ...node,
        x: child.x ?? 0,
        y: child.y ?? 0,
        z: 0,
      }
    }) ?? []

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
      sourcePosition: {
        x: source?.x ?? 0,
        y: source?.y ?? 0,
        z: source?.z ?? 0,
      },
      targetPosition: {
        x: target?.x ?? 0,
        y: target?.y ?? 0,
        z: target?.z ?? 0,
      },
    }
  })

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    bounds: normalizedBounds,
  }
}
