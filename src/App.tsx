import { useState } from 'react'
import { Reticulum } from './components/Reticulum'
import type { GraphData, ThemeName, LayoutAlgorithm, TooltipTrigger, TooltipPosition, RendererType } from './types/graph'
import './App.css'

// Sample graph data
const sampleData: GraphData = {
  nodes: [
    { id: 'n1', label: 'Alice', size: 12, group: 'Engineering' },
    { id: 'n2', label: 'Bob', size: 15, group: 'Engineering' },
    { id: 'n3', label: 'Carol', size: 10, group: 'Design' },
    { id: 'n4', label: 'Dave', size: 8, group: 'Design' },
    { id: 'n5', label: 'Eve', size: 14, group: 'Product' },
    { id: 'n6', label: 'Frank', size: 11, group: 'Product' },
    { id: 'n7', label: 'Grace', size: 9, group: 'Engineering' },
  ],
  edges: [
    { id: "e1", source: 'n1', target: 'n2', weight: 2, label: 'collaborates with' },
    { id: "e2", source: 'n1', target: 'n3', weight: 1, label: 'mentors' },
    { id: "e3", source: 'n2', target: 'n4', weight: 1, label: 'reports to' },
    { id: "e4", source: 'n3', target: 'n4', weight: 2, label: 'works with' },
    { id: "e5", source: 'n4', target: 'n5', weight: 1, label: 'coordinates with' },
    { id: "e6", source: 'n5', target: 'n6', weight: 2, label: 'manages' },
    { id: "e7", source: 'n6', target: 'n7', weight: 1, label: 'supports' },
    { id: "e8", source: 'n7', target: 'n1', weight: 1, label: 'pairs with' },
  ],
}

function App() {
  const [theme, setTheme] = useState<ThemeName>('constellation')
  const [layout, setLayout] = useState<LayoutAlgorithm>('force-directed')
  const [tooltipTrigger, setTooltipTrigger] = useState<TooltipTrigger>('hover')
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition>('element')
  const [renderer, setRenderer] = useState<RendererType>('auto')

  return (
    <div style={{ display: 'flex', height: '100dvh', fontFamily: 'sans-serif' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Reticulum
          data={sampleData}
          theme={theme}
          layout={layout}
          width="100%"
          height="100%"
          interactive={true}
          tooltip={{ trigger: tooltipTrigger, position: tooltipPosition }}
          renderer={renderer}
          onNodeClick={(node) => {
            console.log('Clicked node:', node)
          }}
          onNodeHover={(node) => {
            if (node) {
              console.log('Hovering:', node.label || node.id)
            }
          }}
          onEdgeClick={(edge) => {
            console.log('Clicked edge:', edge)
          }}
        />
      </div>

      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        flexShrink: 0,
        width: '200px',
        borderLeft: '1px solid #333',
        background: '#1a1a1a',
        color: '#ccc',
        fontSize: '13px',
        overflowY: 'auto',
      }}>
        <h1 style={{ margin: 0, fontSize: '1rem', color: '#fff' }}>Reticulum Demo</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label>Theme</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ThemeName)}
            style={{ padding: '5px 8px' }}
          >
            <option value="constellation">Constellation</option>
            <option value="minimal">Minimal</option>
            <option value="neural">Neural Network</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label>Layout</label>
          <select
            value={layout}
            onChange={(e) => setLayout(e.target.value as LayoutAlgorithm)}
            style={{ padding: '5px 8px' }}
          >
            <option value="force-directed">Force-Directed</option>
            <option value="hierarchical">Hierarchical</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label>Renderer</label>
          <select
            value={renderer}
            onChange={(e) => setRenderer(e.target.value as RendererType)}
            style={{ padding: '5px 8px' }}
          >
            <option value="auto">Auto</option>
            <option value="svg">SVG</option>
            <option value="webgl">WebGL</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label>Tooltip Trigger</label>
          <select
            value={tooltipTrigger}
            onChange={(e) => setTooltipTrigger(e.target.value as TooltipTrigger)}
            style={{ padding: '5px 8px' }}
          >
            <option value="click">Click</option>
            <option value="hover">Hover</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label>Tooltip Position</label>
          <select
            value={tooltipPosition}
            onChange={(e) => setTooltipPosition(e.target.value as TooltipPosition)}
            style={{ padding: '5px 8px' }}
          >
            <option value="top-right">Top Right</option>
            <option value="top-left">Top Left</option>
            <option value="bottom-right">Bottom Right</option>
            <option value="bottom-left">Bottom Left</option>
            <option value="element">Follow Element</option>
          </select>
        </div>

        <span style={{ fontSize: '11px', color: '#888', lineHeight: 1.4 }}>
          Click to select &middot; Drag to pan &middot; Scroll to zoom
        </span>
      </div>
    </div>
  )
}

export default App
