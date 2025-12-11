import type { Edge, GraphData, Node } from '../types/graph'

export interface NormalizedGraph {
  nodes: Node[]
  edges: Edge[]
}

export class GraphValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'GraphValidationError'
  }
}

export function normalizeGraphData(input: GraphData): NormalizedGraph {
  if (!input) {
    throw new GraphValidationError('Graph data is required')
  }

  const nodes = dedupeNodes(input.nodes ?? [])
  const nodeIds = new Set(nodes.map((n) => n.id))

  const edges = dedupeEdges(input.edges ?? [])

  for (const edge of edges) {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      throw new GraphValidationError(
        `Edge "${edge.source}->${edge.target}" references missing node`,
      )
    }
  }

  return { nodes, edges }
}

function dedupeNodes(nodes: Node[]): Node[] {
  const seen = new Set<string>()
  const result: Node[] = []

  for (const node of nodes) {
    if (!node.id) {
      throw new GraphValidationError('All nodes must have an id')
    }
    if (seen.has(node.id)) continue
    seen.add(node.id)
    result.push({
      id: node.id,
      label: node.label,
      size: typeof node.size === 'number' ? node.size : undefined,
      group: node.group,
      ...node,
    })
  }

  return result
}

function dedupeEdges(edges: Edge[]): Edge[] {
  const seen = new Set<string>()
  const result: Edge[] = []

  for (const edge of edges) {
    if (!edge.source || !edge.target) {
      throw new GraphValidationError('All edges must have source and target')
    }
    const key = `${edge.source}->${edge.target}`
    if (seen.has(key)) continue
    seen.add(key)
    result.push({
      source: edge.source,
      target: edge.target,
      weight: typeof edge.weight === 'number' ? edge.weight : undefined,
      ...edge,
    })
  }

  return result
}

