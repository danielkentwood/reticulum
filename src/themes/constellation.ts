import type { Theme } from '../types/graph'

export const constellationTheme: Theme = {
  name: 'constellation',
  palette: {
    primary: '#7dd3fc',
    secondary: '#a855f7',
    background: '#050816',
    accent: '#22d3ee',
    muted: '#5c6a82',
  },
  node: {
    baseSize: 8,
    opacity: 1.0,
    emissive: '#7dd3fc',
    emissiveIntensity: 1.5,
    edgeGlow: '#22d3ee',
  },
  edge: {
    width: 1.5,
    opacity: 0.5,
    curved: false,
  },
  background: {
    color: '#020617',
  },
  animation: {
    pulse: true,
  },
}

