import type { GraphData, LayoutResult } from '../types/graph'

export interface LayoutOptions {
  width: number
  height: number
  iterations?: number
  chargeStrength?: number
  linkDistance?: number
  layeringDirection?: 'TB' | 'BT' | 'LR' | 'RL'
}

export type LayoutAlgorithmRunner = (
  data: GraphData,
  options: LayoutOptions,
) => Promise<LayoutResult>

