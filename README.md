<div align="center">
  <img src="public/reticulum.png" alt="Reticulum Logo" width="400" />

  > A React component library for beautiful graph visualizations
</div>

[![npm version](https://badge.fury.io/js/reticulum.svg)](https://www.npmjs.com/package/reticulum)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Reticulum transforms complex graph data into stunning, interactive visualizations with minimal effort. Unlike existing tools that require extensive configuration, Reticulum provides curated aesthetic presets that make your graph data instantly beautiful and engaging.

## Features

- **Beautiful Themes** — Constellation, minimal, and neural network themes out of the box
- **High Performance** — WebGL-powered rendering via React Three Fiber, with SVG fallback for smaller graphs
- **Multiple Layouts** — Force-directed (d3-force) and hierarchical (ELK.js) algorithms included
- **Interactive** — Pan, zoom, select, and hover interactions built-in
- **Customizable** — Override any visual property while maintaining theme aesthetics
- **Accessible** — Keyboard navigation and ARIA support
- **TypeScript** — Full type safety and excellent IDE support

## Quick Start

### Setup

Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd reticulum
npm install
```

### Basic Usage

```tsx
import { Reticulum } from 'reticulum'

const data = {
  nodes: [
    { id: '1', label: 'Alice', size: 10, group: 'Engineering' },
    { id: '2', label: 'Bob', size: 15, group: 'Engineering' },
    { id: '3', label: 'Carol', size: 8, group: 'Design' },
  ],
  edges: [
    { source: '1', target: '2', weight: 1 },
    { source: '2', target: '3', weight: 2 },
  ],
}

function App() {
  return (
    <Reticulum
      data={data}
      theme="constellation"
      layout="force-directed"
      width={800}
      height={600}
      onNodeClick={(node) => console.log('Clicked:', node)}
    />
  )
}
```

## Themes

### Constellation

Space-inspired theme with glowing nodes and luminous edges.

```tsx
<Reticulum data={data} theme="constellation" layout="force-directed" />
```

**Best for**: Knowledge graphs, research networks, data exploration

### Minimal

Clean, professional theme for business applications.

```tsx
<Reticulum data={data} theme="minimal" layout="hierarchical" />
```

**Best for**: Org charts, business presentations, dashboards

### Neural Network

Biological/AI-inspired theme with gradient-filled nodes.

```tsx
<Reticulum data={data} theme="neural" layout="force-directed" />
```

**Best for**: ML model visualization, biological networks

## Layouts

### Force-Directed

Physics-based layout using d3-force that creates natural clustering.

```tsx
<Reticulum data={data} theme="constellation" layout="force-directed" />
```

### Hierarchical

Tree-based arrangement powered by ELK.js with configurable direction.

```tsx
<Reticulum data={data} theme="minimal" layout="hierarchical" />
```

## Customization

Override specific visual properties while maintaining the theme's aesthetic:

```tsx
<Reticulum
  data={data}
  theme="constellation"
  layout="force-directed"
  customization={{
    nodeColor: (node) => node.group === 'Engineering' ? '#ff0000' : undefined,
    nodeSize: (node) => (node.size ?? 10) * 2,
    edgeWidth: (edge) => edge.weight * 1.5,
    backgroundColor: '#000033',
  }}
/>
```

## Interactivity

Handle user interactions with standard React patterns:

```tsx
<Reticulum
  data={data}
  theme="minimal"
  layout="force-directed"
  interactive={true}
  onNodeClick={(node) => console.log('Clicked:', node)}
  onNodeHover={(node) => console.log('Hovering:', node)}
  onEdgeClick={(edge) => console.log('Edge clicked:', edge)}
/>
```

### Keyboard Navigation

- **Tab** / **Shift+Tab**: Navigate between nodes
- **Enter** / **Space**: Select focused node
- **Escape**: Clear selection

## Renderer

Reticulum automatically selects the best renderer based on graph size:

- **SVG** for small graphs (≤ 100 nodes) — crisp rendering, DOM-based
- **WebGL** for larger graphs — GPU-accelerated via React Three Fiber

You can override this with the `renderer` prop (`'auto'`, `'svg'`, or `'webgl'`).

## API Reference

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `data` | `GraphData` | Yes | — | Graph nodes and edges |
| `theme` | `ThemeName \| Theme` | Yes | — | Visual theme to apply |
| `layout` | `LayoutAlgorithm` | Yes | — | Layout algorithm |
| `width` | `number \| string` | No | `'100%'` | Container width |
| `height` | `number \| string` | No | `'600px'` | Container height |
| `interactive` | `boolean` | No | `true` | Enable interactions |
| `renderer` | `RendererType` | No | `'auto'` | Renderer selection (`'auto'`, `'svg'`, `'webgl'`) |
| `onNodeClick` | `(node: Node) => void` | No | — | Node click handler |
| `onNodeHover` | `(node: Node \| null) => void` | No | — | Node hover handler |
| `onEdgeClick` | `(edge: Edge) => void` | No | — | Edge click handler |
| `customization` | `CustomizationConfig` | No | — | Theme overrides |
| `animation` | `AnimationConfig` | No | — | Animation settings |
| `controls` | `Partial<ControlsConfig>` | No | — | Pan/zoom settings |
| `tooltip` | `TooltipConfig` | No | — | Tooltip trigger and position |
| `accessibility` | `{ ariaLabel?: string }` | No | — | Accessibility options |

### Types

```typescript
interface GraphData {
  nodes: Node[]
  edges: Edge[]
}

interface Node {
  id: string
  label?: string
  size?: number
  group?: string
  [key: string]: unknown
}

interface Edge {
  source: string  // node id
  target: string  // node id
  weight?: number
  [key: string]: unknown
}

type ThemeName = 'constellation' | 'minimal' | 'neural'
type LayoutAlgorithm = 'force-directed' | 'hierarchical'
type RendererType = 'auto' | 'svg' | 'webgl'
```

## Development

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Run Storybook
npm run storybook

# Run tests (watch mode)
npm test

# Run tests once
npm test -- --run

# Lint
npm run lint

# Build library
npm run build
```

## Tech Stack

- **React** 18/19 (peer dependency)
- **Three.js** via React Three Fiber — WebGL rendering
- **D3-force** — Force-directed layout
- **ELK.js** — Hierarchical layout
- **Zustand** — State management
- **Vite** — Library-mode build (ES + UMD)
- **Vitest** — Testing
- **Storybook** v8 — Component documentation

## Contributing

Contributions are welcome! Please read the [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT
