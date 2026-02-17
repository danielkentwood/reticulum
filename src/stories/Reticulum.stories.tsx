import type { Meta, StoryObj } from '@storybook/react'
import { Reticulum } from '../components/Reticulum'
import type { GraphData } from '../types/graph'

// Sample graph data
const smallGraphData: GraphData = {
  nodes: [
    { id: '1', label: 'Node 1', size: 10, group: 'A' },
    { id: '2', label: 'Node 2', size: 15, group: 'A' },
    { id: '3', label: 'Node 3', size: 8, group: 'B' },
    { id: '4', label: 'Node 4', size: 12, group: 'B' },
    { id: '5', label: 'Node 5', size: 10, group: 'C' },
  ],
  edges: [
    { source: '1', target: '2', weight: 1 },
    { source: '1', target: '3', weight: 2 },
    { source: '2', target: '4', weight: 1 },
    { source: '3', target: '4', weight: 1 },
    { source: '4', target: '5', weight: 2 },
  ],
}

const mediumGraphData: GraphData = {
  nodes: Array.from({ length: 20 }, (_, i) => ({
    id: `${i + 1}`,
    label: `Node ${i + 1}`,
    size: Math.random() * 10 + 5,
    group: ['A', 'B', 'C', 'D'][i % 4],
  })),
  edges: Array.from({ length: 30 }, (_, i) => ({
    source: `${Math.floor(Math.random() * 20) + 1}`,
    target: `${Math.floor(Math.random() * 20) + 1}`,
    weight: Math.random() * 3,
  })).filter((e) => e.source !== e.target),
}

const meta = {
  title: 'Reticulum/Graph',
  component: Reticulum,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: 'select',
      options: ['constellation', 'minimal', 'neural'],
    },
    layout: {
      control: 'select',
      options: ['force-directed', 'forceatlas2', 'noverlap'],
    },
  },
} satisfies Meta<typeof Reticulum>

export default meta
type Story = StoryObj<typeof meta>

// Stories
export const ConstellationTheme: Story = {
  args: {
    data: smallGraphData,
    theme: 'constellation',
    layout: 'force-directed',
    width: 800,
    height: 600,
    interactive: true,
  },
}

export const MinimalTheme: Story = {
  args: {
    data: smallGraphData,
    theme: 'minimal',
    layout: 'force-directed',
    width: 800,
    height: 600,
    interactive: true,
  },
}

export const NeuralTheme: Story = {
  args: {
    data: smallGraphData,
    theme: 'neural',
    layout: 'force-directed',
    width: 800,
    height: 600,
    interactive: true,
  },
}

export const ForceAtlas2Layout: Story = {
  args: {
    data: smallGraphData,
    theme: 'minimal',
    layout: 'forceatlas2',
    width: 800,
    height: 600,
    interactive: true,
  },
}

export const NoverlapLayout: Story = {
  args: {
    data: smallGraphData,
    theme: 'constellation',
    layout: 'noverlap',
    width: 800,
    height: 600,
    interactive: true,
  },
}

export const MediumGraph: Story = {
  args: {
    data: mediumGraphData,
    theme: 'constellation',
    layout: 'force-directed',
    width: 1000,
    height: 700,
    interactive: true,
  },
}

export const WithCustomization: Story = {
  args: {
    data: smallGraphData,
    theme: 'minimal',
    layout: 'force-directed',
    width: 800,
    height: 600,
    interactive: true,
    customization: {
      nodeColor: (node) => {
        if (node.group === 'A') return '#ef4444'
        if (node.group === 'B') return '#3b82f6'
        return '#10b981'
      },
      nodeSize: (node) => (node.size ?? 10) * 1.5,
    },
  },
}

