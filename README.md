<div align="center">
  <img src="public/reticulum.png" alt="Reticulum Logo" width="400" />

  > A React component library for beautiful graph visualizations
</div>

[![npm version](https://badge.fury.io/js/reticulum.svg)](https://www.npmjs.com/package/reticulum)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Reticulum transforms complex graph data into stunning, interactive visualizations with minimal effort. Unlike existing tools that require extensive configuration, Reticulum provides curated aesthetic presets that make your graph data instantly beautiful and engaging.

## ✨ Features

- 🎨 **Beautiful Themes** - Constellation, minimal, and neural network themes out of the box
- ⚡ **High Performance** - WebGL-powered rendering with React Three Fiber
- 🎯 **Multiple Layouts** - Force-directed and hierarchical algorithms included
- 🎮 **Interactive** - Pan, zoom, select, and hover interactions built-in
- 🎭 **Customizable** - Override any visual property while maintaining theme aesthetics
- ♿ **Accessible** - Keyboard navigation and ARIA support
- 📦 **TypeScript** - Full type safety and excellent IDE support

## 🚀 Quick Start

### Installation

```bash
npm install reticulum
# or
yarn add reticulum
# or
pnpm add reticulum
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

## 🎨 Themes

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

## 📐 Layouts

### Force-Directed

Physics-based layout that creates natural clustering.

```tsx
<Reticulum data={data} theme="constellation" layout="force-directed" />
```

### Hierarchical

Top-down tree-based arrangement.

```tsx
<Reticulum data={data} theme="minimal" layout="hierarchical" />
```

## 🎛️ Customization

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

## 🎮 Interactivity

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
- **Arrow keys**: Pan the viewport
- **+** / **-**: Zoom in/out
- **Enter** / **Space**: Select focused node
- **Escape**: Clear selection

## 📖 API Reference

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `data` | `GraphData` | ✅ | - | Graph nodes and edges |
| `theme` | `ThemeName \| Theme` | ✅ | - | Visual theme to apply |
| `layout` | `LayoutAlgorithm` | ✅ | - | Layout algorithm |
| `width` | `number \| string` | ❌ | `'100%'` | Container width |
| `height` | `number \| string` | ❌ | `'600px'` | Container height |
| `interactive` | `boolean` | ❌ | `true` | Enable interactions |
| `onNodeClick` | `(node: Node) => void` | ❌ | - | Node click handler |
| `onNodeHover` | `(node: Node \| null) => void` | ❌ | - | Node hover handler |
| `onEdgeClick` | `(edge: Edge) => void` | ❌ | - | Edge click handler |
| `customization` | `CustomizationConfig` | ❌ | - | Theme overrides |
| `animation` | `AnimationConfig` | ❌ | - | Animation settings |
| `controls` | `ControlsConfig` | ❌ | - | Pan/zoom settings |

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
  [key: string]: any
}

interface Edge {
  source: string  // node id
  target: string  // node id
  weight?: number
  [key: string]: any
}
```

## 🧪 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run Storybook
npm run storybook

# Run tests
npm test

# Build library
npm run build:lib
```

## 📊 Performance

- **Small graphs** (< 100 nodes): 60 FPS
- **Medium graphs** (100-1,000 nodes): 60 FPS, < 100ms initial render
- **Large graphs** (1,000+ nodes): 30+ FPS with optimizations

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

MIT © [Your Name]

## 🙏 Acknowledgments

Built with:
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - React renderer for Three.js
- [Three.js](https://threejs.org/) - WebGL rendering
- [D3 Force](https://github.com/d3/d3-force) - Force-directed layout
- [ELK.js](https://github.com/kieler/elkjs) - Hierarchical layout
- [Zustand](https://github.com/pmndrs/zustand) - State management

## 🔗 Links

- [Documentation](https://reticulum.dev)
- [Storybook](https://storybook.reticulum.dev)
- [GitHub](https://github.com/yourusername/reticulum)
- [npm](https://www.npmjs.com/package/reticulum)
