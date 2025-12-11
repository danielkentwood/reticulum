import type { Theme } from '../types/graph'

export const minimalTheme: Theme = {
  name: 'minimal',
  palette: {
    primary: '#0f172a',
    secondary: '#1e293b',
    background: '#f8fafc',
    accent: '#2563eb',
    muted: '#334155',
  },
  node: {
    baseSize: 7,
    opacity: 0.9,
  },
  edge: {
    width: 0.75,
    opacity: 0.9,
    curved: false,
  },
  background: {
    color: '#f8fafc',
  },
  animation: {
    pulse: false,
  },
}

