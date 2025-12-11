import type { Theme } from '../types/graph'

export const neuralTheme: Theme = {
  name: 'neural',
  palette: {
    primary: '#c084fc',
    secondary: '#22d3ee',
    background: '#0b1021',
    accent: '#f472b6',
    muted: '#111827',
  },
  node: {
    baseSize: 8,
    opacity: 0.92,
    emissive: '#c084fc',
  },
  edge: {
    width: 1.3,
    opacity: 0.4,
    curved: true,
  },
  background: {
    color: '#0b1021',
  },
  animation: {
    pulse: true,
    breathing: true,
  },
}

