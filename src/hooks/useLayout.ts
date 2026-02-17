import { useEffect, useMemo, useState } from 'react'
import { runForceDirectedLayout } from '../layouts/force-directed'
import { runForceAtlas2Layout } from '../layouts/forceatlas2'
import { runNoverlapLayout } from '../layouts/noverlap'
import type {
  GraphData,
  LayoutAlgorithm,
  LayoutResult,
} from '../types/graph'
import type { LayoutOptions } from '../layouts/layout-types'

interface UseLayoutResult {
  layout: LayoutResult | null
  loading: boolean
  error: string | null
}

const DEFAULT_DIMENSIONS = { width: 800, height: 600 }

const layoutRunners: Record<LayoutAlgorithm, (data: GraphData, opts: LayoutOptions) => Promise<LayoutResult>> = {
  'force-directed': runForceDirectedLayout,
  'forceatlas2': runForceAtlas2Layout,
  'noverlap': runNoverlapLayout,
}

export function useLayout(
  data: GraphData,
  layoutAlgorithm: LayoutAlgorithm,
  options: Partial<LayoutOptions> = {},
): UseLayoutResult {
  const [layout, setLayout] = useState<LayoutResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Scale layout space so larger graphs have proportionally more room
  const nodeCount = data.nodes.length
  const densityScale = Math.max(1, Math.sqrt(nodeCount / 5))

  const resolvedOptions: LayoutOptions = useMemo(
    () => ({
      width: (options.width ?? DEFAULT_DIMENSIONS.width) * densityScale,
      height: (options.height ?? DEFAULT_DIMENSIONS.height) * densityScale,
      iterations: options.iterations ?? 200,
      chargeStrength: options.chargeStrength ?? -80,
      linkDistance: options.linkDistance ?? 80,
      minimizeCrossings: options.minimizeCrossings ?? false,
      forceAtlas2Settings: options.forceAtlas2Settings,
      forceAtlas2Iterations: options.forceAtlas2Iterations,
      noverlapSettings: options.noverlapSettings,
      noverlapMaxIterations: options.noverlapMaxIterations,
    }),
    [
      options.width,
      options.height,
      options.iterations,
      options.chargeStrength,
      options.linkDistance,
      options.minimizeCrossings,
      options.forceAtlas2Settings,
      options.forceAtlas2Iterations,
      options.noverlapSettings,
      options.noverlapMaxIterations,
      densityScale,
    ],
  )

  // Create stable data hash for dependency
  const dataHash = useMemo(() => {
    return JSON.stringify({
      nodeIds: data.nodes.map((n) => n.id),
      edgeIds: data.edges.map((e) => `${e.source}-${e.target}`),
    })
  }, [data])

  useEffect(() => {
    let cancelled = false
    async function run() {
      setLoading(true)
      setError(null)
      try {
        const runner = layoutRunners[layoutAlgorithm]
        const result = await runner(data, resolvedOptions)
        if (!cancelled) {
          setLayout(result)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Layout error:', err)
          setError(err instanceof Error ? err.message : 'Layout failed')
          setLayout(null)
          setLoading(false)
        }
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [dataHash, layoutAlgorithm, resolvedOptions])

  return { layout, loading, error }
}
