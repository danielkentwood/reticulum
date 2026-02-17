import { useState } from 'react'
import { Reticulum } from './components/Reticulum'
import type { ThemeName, LayoutAlgorithm, TooltipTrigger, TooltipPosition, RendererType } from './types/graph'
import { smallGraph, largeGraph } from './sample-data'
import './App.css'

type DatasetName = 'small' | 'large'

const datasets = {
  small: smallGraph,
  large: largeGraph,
} as const

function App() {
  const [dataset, setDataset] = useState<DatasetName>('small')
  const [theme, setTheme] = useState<ThemeName>('constellation')
  const [layout, setLayout] = useState<LayoutAlgorithm>('force-directed')
  const [tooltipTrigger, setTooltipTrigger] = useState<TooltipTrigger>('hover')
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition>('element')
  const [renderer, setRenderer] = useState<RendererType>('auto')

  return (
    <div style={{ display: 'flex', height: '100dvh', fontFamily: 'sans-serif' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Reticulum
          data={datasets[dataset]}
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
          <label>Dataset</label>
          <select
            value={dataset}
            onChange={(e) => setDataset(e.target.value as DatasetName)}
            style={{ padding: '5px 8px' }}
          >
            <option value="small">Small (7 nodes)</option>
            <option value="large">Large (100 nodes)</option>
          </select>
        </div>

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
            <option value="forceatlas2">ForceAtlas2</option>
            <option value="noverlap">Noverlap</option>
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
