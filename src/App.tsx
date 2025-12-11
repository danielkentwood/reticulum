import { useState } from 'react'
import { Reticulum } from './components/Reticulum'
import type { GraphData, ThemeName, LayoutAlgorithm } from './types/graph'
import './App.css'

// Sample graph data
const sampleData: GraphData = {
  nodes: [
    { id: '1', label: 'Alice', size: 12, group: 'Engineering' },
    { id: '2', label: 'Bob', size: 15, group: 'Engineering' },
    { id: '3', label: 'Carol', size: 10, group: 'Design' },
    { id: '4', label: 'Dave', size: 8, group: 'Design' },
    { id: '5', label: 'Eve', size: 14, group: 'Product' },
    { id: '6', label: 'Frank', size: 11, group: 'Product' },
    { id: '7', label: 'Grace', size: 9, group: 'Engineering' },
  ],
  edges: [
    { source: '1', target: '2', weight: 2, label: 'collaborates with' },
    { source: '1', target: '3', weight: 1, label: 'mentors' },
    { source: '2', target: '4', weight: 1, label: 'reports to' },
    { source: '3', target: '4', weight: 2, label: 'works with' },
    { source: '4', target: '5', weight: 1, label: 'coordinates with' },
    { source: '5', target: '6', weight: 2, label: 'manages' },
    { source: '6', target: '7', weight: 1, label: 'supports' },
    { source: '7', target: '1', weight: 1, label: 'pairs with' },
  ],
}

function App() {
  const [theme, setTheme] = useState<ThemeName>('constellation')
  const [layout, setLayout] = useState<LayoutAlgorithm>('force-directed')

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '3000px', margin: '0 auto' }}>
      <h1>Reticulum Demo</h1>
      <p>Interactive graph visualization component for React</p>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '20px' }}>
        <div>
          <label style={{ marginRight: '10px' }}>Theme:</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ThemeName)}
            style={{ padding: '5px 10px' }}
          >
            <option value="constellation">Constellation</option>
            <option value="minimal">Minimal</option>
            <option value="neural">Neural Network</option>
          </select>
        </div>

        <div>
          <label style={{ marginRight: '10px' }}>Layout:</label>
          <select
            value={layout}
            onChange={(e) => setLayout(e.target.value as LayoutAlgorithm)}
            style={{ padding: '5px 10px' }}
          >
            <option value="force-directed">Force-Directed</option>
            <option value="hierarchical">Hierarchical</option>
          </select>
        </div>
      </div>

      <Reticulum
        data={sampleData}
        theme={theme}
        layout={layout}
        width={1200}
        height={800}
        interactive={true}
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

      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <h3>Keyboard Controls:</h3>
        <ul>
          <li><strong>Tab / Shift+Tab:</strong> Navigate nodes</li>
          <li><strong>Enter / Space:</strong> Select focused node</li>
          <li><strong>Escape:</strong> Clear selection</li>
          <li><strong>Mouse:</strong> Click to select, drag to pan, scroll to zoom</li>
        </ul>
      </div>
    </div>
  )
}

export default App
