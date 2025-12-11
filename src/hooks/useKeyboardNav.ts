import { useEffect } from 'react'
import type { PositionedNode } from '../types/graph'
import { useGraphStore } from '../store/graph-store'

export function useKeyboardNav(nodes: PositionedNode[], enable: boolean) {
  const { focusId, setFocus, toggleSelected, clearSelection } = useGraphStore()

  useEffect(() => {
    if (!enable) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        clearSelection()
        return
      }
      if (event.key === 'Enter' || event.key === ' ') {
        if (focusId) toggleSelected(focusId)
        return
      }
      if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Tab'].includes(event.key)) {
        event.preventDefault()
        const currentIndex = nodes.findIndex((n) => n.id === focusId)
        const nextIndex =
          event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === 'Tab'
            ? currentIndex + 1
            : currentIndex - 1
        const safeIndex = ((nextIndex % nodes.length) + nodes.length) % nodes.length
        const next = nodes[safeIndex]
        if (next) setFocus(next.id)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nodes, enable, focusId, setFocus, toggleSelected, clearSelection])
}

