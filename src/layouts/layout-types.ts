import type { GraphData, LayoutResult } from '../types/graph'
import type { ForceAtlas2Settings } from 'graphology-layout-forceatlas2'
import type { NoverlapSettings } from 'graphology-layout-noverlap'

export interface LayoutOptions {
  width: number
  height: number

  // d3-force options
  iterations?: number
  chargeStrength?: number
  linkDistance?: number
  minimizeCrossings?: boolean

  // ForceAtlas2 options
  forceAtlas2Settings?: ForceAtlas2Settings
  forceAtlas2Iterations?: number

  // Noverlap options
  noverlapSettings?: NoverlapSettings
  noverlapMaxIterations?: number
}

export type LayoutAlgorithmRunner = (
  data: GraphData,
  options: LayoutOptions,
) => Promise<LayoutResult>
