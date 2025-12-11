import { describe, it, expect } from 'vitest'
import { normalizeGraphData, GraphValidationError } from './data-normalization'

describe('normalizeGraphData', () => {
  it('should normalize valid graph data', () => {
    const input = {
      nodes: [
        { id: '1', label: 'Node 1' },
        { id: '2', label: 'Node 2' },
      ],
      edges: [{ source: '1', target: '2' }],
    }

    const result = normalizeGraphData(input)

    expect(result.nodes).toHaveLength(2)
    expect(result.edges).toHaveLength(1)
    expect(result.nodes[0].id).toBe('1')
    expect(result.edges[0].source).toBe('1')
    expect(result.edges[0].target).toBe('2')
  })

  it('should throw error for null data', () => {
    expect(() => normalizeGraphData(null as any)).toThrow(GraphValidationError)
  })

  it('should throw error for edge with missing node', () => {
    const input = {
      nodes: [{ id: '1', label: 'Node 1' }],
      edges: [{ source: '1', target: '2' }],
    }

    expect(() => normalizeGraphData(input)).toThrow(GraphValidationError)
    expect(() => normalizeGraphData(input)).toThrow(/references missing node/)
  })

  it('should throw error for node without id', () => {
    const input = {
      nodes: [{ label: 'Node 1' } as any],
      edges: [],
    }

    expect(() => normalizeGraphData(input)).toThrow(GraphValidationError)
    expect(() => normalizeGraphData(input)).toThrow(/must have an id/)
  })

  it('should deduplicate duplicate nodes', () => {
    const input = {
      nodes: [
        { id: '1', label: 'Node 1' },
        { id: '1', label: 'Node 1 Duplicate' },
        { id: '2', label: 'Node 2' },
      ],
      edges: [],
    }

    const result = normalizeGraphData(input)

    expect(result.nodes).toHaveLength(2)
    expect(result.nodes[0].label).toBe('Node 1') // First one wins
  })

  it('should deduplicate duplicate edges', () => {
    const input = {
      nodes: [
        { id: '1', label: 'Node 1' },
        { id: '2', label: 'Node 2' },
      ],
      edges: [
        { source: '1', target: '2' },
        { source: '1', target: '2' },
      ],
    }

    const result = normalizeGraphData(input)

    expect(result.edges).toHaveLength(1)
  })

  it('should handle empty nodes and edges', () => {
    const input = {
      nodes: [],
      edges: [],
    }

    const result = normalizeGraphData(input)

    expect(result.nodes).toHaveLength(0)
    expect(result.edges).toHaveLength(0)
  })

  it('should preserve custom node properties', () => {
    const input = {
      nodes: [{ id: '1', label: 'Node 1', customProp: 'custom value' }],
      edges: [],
    }

    const result = normalizeGraphData(input)

    expect(result.nodes[0]).toHaveProperty('customProp', 'custom value')
  })
})

