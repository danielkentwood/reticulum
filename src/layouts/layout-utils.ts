export function computeBounds(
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

/**
 * Normalize node positions using uniform scaling to fit within
 * width × height while preserving the graph's natural proportions.
 * Returns the actual post-normalization bounds.
 */
export function normalizeToViewport(
  nodes: { x: number; y: number }[],
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
  width: number,
  height: number,
): { minX: number; maxX: number; minY: number; maxY: number } {
  const spanX = Math.max(bounds.maxX - bounds.minX, 1)
  const spanY = Math.max(bounds.maxY - bounds.minY, 1)

  // Uniform scale: use the smaller factor to preserve aspect ratio
  const scale = Math.min(width / spanX, height / spanY)

  const centerX = (bounds.minX + bounds.maxX) / 2
  const centerY = (bounds.minY + bounds.maxY) / 2

  for (const node of nodes) {
    node.x = (node.x - centerX) * scale
    node.y = (node.y - centerY) * scale
  }

  return computeBounds(nodes)
}
