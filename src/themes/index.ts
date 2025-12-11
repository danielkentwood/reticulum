import type { Theme, ThemeName } from '../types/graph'
import { constellationTheme } from './constellation'
import { minimalTheme } from './minimal'
import { neuralTheme } from './neural'

const registry: Record<ThemeName, Theme> = {
  constellation: constellationTheme,
  minimal: minimalTheme,
  neural: neuralTheme,
}

export function resolveTheme(theme: ThemeName | Theme): Theme {
  if (typeof theme === 'string') {
    return registry[theme] ?? minimalTheme
  }
  return theme
}

export { constellationTheme, minimalTheme, neuralTheme }

