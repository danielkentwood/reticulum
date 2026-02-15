import { create } from 'zustand'

interface GraphState {
  selectedIds: Set<string>
  hoveredId: string | null
  hoveredEdgeId: string | null
  focusId: string | null
  tooltipScreenPosition: { x: number; y: number } | null
  setHovered: (id: string | null) => void
  setHoveredEdge: (id: string | null) => void
  toggleSelected: (id: string) => void
  clearSelection: () => void
  setFocus: (id: string | null) => void
  setTooltipScreenPosition: (pos: { x: number; y: number } | null) => void
}

export const useGraphStore = create<GraphState>((set) => ({
  selectedIds: new Set(),
  hoveredId: null,
  hoveredEdgeId: null,
  focusId: null,
  tooltipScreenPosition: null,
  setHovered: (id) => set({ hoveredId: id }),
  setHoveredEdge: (id) => set({ hoveredEdgeId: id }),
  toggleSelected: (id) =>
    set((state) => {
      const next = new Set(state.selectedIds)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return { selectedIds: next, focusId: id }
    }),
  clearSelection: () => set({ selectedIds: new Set(), focusId: null }),
  setFocus: (id) => set({ focusId: id }),
  setTooltipScreenPosition: (pos) => set({ tooltipScreenPosition: pos }),
}))

