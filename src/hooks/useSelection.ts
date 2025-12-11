import { useMemo } from 'react'
import { useGraphStore } from '../store/graph-store'

export function useSelection() {
  const { selectedIds, hoveredId, focusId, toggleSelected, setHovered, clearSelection, setFocus } =
    useGraphStore()

  return useMemo(
    () => ({
      selectedIds,
      hoveredId,
      focusId,
      toggleSelected,
      setHovered,
      clearSelection,
      setFocus,
    }),
    [selectedIds, hoveredId, focusId, toggleSelected, setHovered, clearSelection, setFocus],
  )
}

