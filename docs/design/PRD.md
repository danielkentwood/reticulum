# Product Requirements Document: Reticulum

## 1. Executive Summary

### 1.1 Product Overview
Reticulum is a React component library that transforms complex graph data into beautiful, interactive visualizations. Unlike existing tools that require extensive configuration to achieve presentable results, Reticulum provides curated aesthetic presets that make graph data instantly beautiful and engaging.

### 1.2 Problem Statement
Current graph visualization libraries (react-force-graph, cytoscape.js, vis.js) require significant configuration effort to create visually appealing graphs. Users spend hours tweaking parameters to achieve professional results. Data scientists and developers need their visualizations to be both functional and presentation-ready without extensive design work.

### 1.3 Target Users
- **Primary**: Frontend developers building data visualization applications
- **Secondary**: Data scientists presenting research findings
- **Tertiary**: Product teams creating dashboards and analytics tools

### 1.4 Success Metrics
- **Adoption**: 1,000+ npm downloads/month within 6 months
- **Engagement**: 5+ GitHub stars per week, 20% weekly active user growth
- **Quality**: <100ms render time for graphs with 1,000 nodes, 95%+ satisfaction score
- **Performance**: Successfully render 100,000+ nodes without degradation

---

## 2. Product Goals & Objectives

### 2.1 Primary Goals
1. Enable developers to create stunning graph visualizations in under 5 minutes
2. Provide out-of-the-box aesthetic excellence through curated themes
3. Deliver enterprise-grade performance for large-scale graphs
4. Build a modern, intuitive React API that feels natural to use

### 2.2 Non-Goals (Out of Scope)
- Real-time collaborative editing
- Backend data processing or graph databases
- Native mobile applications (web-based mobile support only)
- 3D graph visualizations (Phase 1)
- Built-in data fetching or API integrations

---

## 3. User Stories & Use Cases

### 3.1 Core User Stories

**As a frontend developer**, I want to:
- Add a graph visualization to my React app with minimal code
- Choose from beautiful preset themes without design expertise
- Customize specific visual elements while maintaining the overall aesthetic
- Handle user interactions (clicks, hovers, selections) with standard React patterns

**As a data scientist**, I want to:
- Visualize research networks and citation graphs professionally
- Export visualizations for publications and presentations
- Demonstrate relationships in large datasets clearly
- Animate network growth over time to show evolution

**As a product manager**, I want to:
- Create org charts and team structure diagrams
- Visualize customer journey maps and user flows
- Present system architecture to stakeholders
- Embed interactive graphs in documentation

### 3.2 Use Case Scenarios

**Use Case 1: Knowledge Graph Visualization**
- **Actor**: Research team
- **Goal**: Visualize academic paper citations
- **Flow**: Import paper data → Apply "Constellation" theme → Configure node sizes by citation count → Add filtering by research area → Export for presentation

**Use Case 2: Organizational Chart**
- **Actor**: HR department
- **Goal**: Display company structure
- **Flow**: Load employee data → Apply "Minimal/Corporate" theme → Use hierarchical layout → Enable node tooltips with employee details → Embed in intranet

**Use Case 3: Social Network Analysis**
- **Actor**: Data analyst
- **Goal**: Understand community structures
- **Flow**: Import social graph data → Apply "Neural Network" theme → Use force-directed layout with clustering → Animate network evolution over time → Identify key influencers

---

## 4. Functional Requirements

### 4.1 Core Component API

#### 4.1.1 Required Props
```typescript
interface ReticulumProps {
  data: GraphData;           // nodes and edges
  theme: ThemeName;          // visual preset identifier
  layout: LayoutAlgorithm;   // positioning algorithm
  width?: number | string;   // container width
  height?: number | string;  // container height
}

interface GraphData {
  nodes: Node[];
  edges: Edge[];
}

interface Node {
  id: string;
  label?: string;
  size?: number;
  group?: string;
  [key: string]: any;  // custom properties
}

interface Edge {
  source: string;
  target: string;
  weight?: number;
  [key: string]: any;  // custom properties
}
```

#### 4.1.2 Optional Props
- `interactive: boolean` - Enable/disable user interactions (default: true)
- `onNodeClick: (node: Node) => void` - Node click handler
- `onNodeHover: (node: Node | null) => void` - Node hover handler
- `onEdgeClick: (edge: Edge) => void` - Edge click handler
- `customization: CustomizationConfig` - Override theme defaults
- `animation: AnimationConfig` - Control animation behavior
- `controls: ControlsConfig` - Pan/zoom/navigation settings
- `accessibility: AccessibilityConfig` - A11y options

### 4.2 Layout Algorithms

#### 4.2.1 Phase 1 Layouts
1. **Force-Directed**
   - Uses physics simulation for natural clustering
   - Configurable forces: charge, link distance, collision
   - Best for: General-purpose networks, social graphs

2. **Hierarchical**
   - Tree-based top-down arrangement
   - Configurable: direction (TB, BT, LR, RL), node spacing
   - Best for: Org charts, dependency trees, taxonomies

#### 4.2.2 Phase 2 Layouts
3. **Circular** - Nodes arranged in concentric circles
4. **Radial** - Tree layout with radial symmetry
5. **Grid** - Regular grid positioning
6. **Manual** - User-defined fixed positions

### 4.3 Visual Themes

#### 4.3.1 Phase 1 Themes

**Constellation Theme**
- **Aesthetic**: Space/astronomy-inspired
- **Nodes**: Glowing orbs with bloom effects, brightness varies by importance
- **Edges**: Thin luminous lines with subtle pulse animation
- **Background**: Deep space gradient (dark blue to black) with particle effects
- **Colors**: Blues, whites, purples
- **Events**: Edges glow bright cyan on selection, ripple effect on new connections
- **Best for**: Knowledge graphs, research networks

**Minimal/Corporate Theme**
- **Aesthetic**: Clean, professional, business-ready
- **Nodes**: Simple circles with subtle shadows
- **Edges**: Straight lines with consistent width
- **Background**: Light gray or white
- **Colors**: Monochrome with optional brand color accents
- **Animation**: Subtle fade transitions only
- **Best for**: Org charts, business presentations, dashboards

**Neural Network Theme**
- **Aesthetic**: Biological/AI-inspired
- **Nodes**: Gradient-filled circles resembling neurons
- **Edges**: Curved connections with directional flow indicators
- **Background**: Dark with subtle grid
- **Colors**: Purple, pink, blue gradients
- **Animation**: Pulse signals traveling along edges, organic breathing effect
- **Best for**: ML model visualization, biological networks

#### 4.3.2 Phase 2 Themes
- **Organic/Botanical**: Nature-inspired with vine-like edges
- **Metro/Subway**: Transit map aesthetic with angular paths

### 4.4 Interactivity Features

#### 4.4.1 Navigation
- **Pan**: Click-drag to move viewport
- **Zoom**: Mouse wheel or pinch gesture (0.1x to 10x range)
- **Fit to View**: Automatically frame all nodes
- **Focus**: Center on specific node with smooth transition

#### 4.4.2 Selection
- **Single Selection**: Click node to select
- **Multi-Selection**: Ctrl/Cmd + click for multiple
- **Lasso Selection**: Click-drag background to draw selection area
- **Programmatic Selection**: API to select nodes by ID or filter

#### 4.4.3 Node Manipulation
- **Drag to Reposition**: Move individual nodes
- **Pin/Unpin**: Fix node positions
- **Expand/Collapse**: Show/hide connected subgraphs
- **Tooltips**: Hover for node/edge details

### 4.5 Performance Requirements

#### 4.5.1 Rendering Performance
- **Small graphs** (< 100 nodes): 60 FPS during interaction
- **Medium graphs** (100-1,000 nodes): 60 FPS, < 100ms initial render
- **Large graphs** (1,000-10,000 nodes): 30 FPS, < 500ms initial render
- **Extra large graphs** (10,000-100,000+ nodes): Use LOD and culling, maintain responsiveness

#### 4.5.2 Optimization Techniques
- **WebGL Rendering**: Use Three.js for hardware acceleration
- **Viewport Culling**: Only render visible nodes
- **Level of Detail (LOD)**: Simplify distant nodes
- **Instanced Rendering**: Batch similar nodes
- **Web Workers**: Offload layout calculations

### 4.6 Customization System

#### 4.6.1 Theme Overrides
```typescript
interface CustomizationConfig {
  nodeColor?: (node: Node) => string;
  nodeSize?: (node: Node) => number;
  nodeShape?: (node: Node) => 'circle' | 'square' | 'diamond';
  edgeColor?: (edge: Edge) => string;
  edgeWidth?: (edge: Edge) => number;
  edgeStyle?: (edge: Edge) => 'solid' | 'dashed' | 'dotted';
  labelColor?: (node: Node) => string;
  labelSize?: (node: Node) => number;
}
```

#### 4.6.2 Behavior Customization
```typescript
interface AnimationConfig {
  enabled: boolean;
  speed: number;           // 0.1 to 2.0 multiplier
  particleEffects: boolean;
  edgePulse: boolean;
  layoutTransition: number; // duration in ms
}

interface ControlsConfig {
  enableZoom: boolean;
  enablePan: boolean;
  enableDrag: boolean;
  zoomSpeed: number;
  minZoom: number;
  maxZoom: number;
}
```

### 4.7 Advanced Features (Phase 2+)

#### 4.7.1 Semantic Zoom Clustering
- Automatically group related nodes when zoomed out
- Progressive disclosure: show cluster → show subgroups → show individual nodes
- Configurable clustering algorithm (spatial, attribute-based, community detection)

#### 4.7.2 Filtering & Search
- Filter nodes by properties (type, group, custom attributes)
- Text search with highlighting
- Filter persistence across interactions
- Filter UI component (optional overlay)

#### 4.7.3 Time-Based Animation
- Replay network evolution over time
- Configurable playback speed and controls (play, pause, scrub)
- Node/edge enter/exit animations
- Timeline scrubber UI

#### 4.7.4 Export Functionality
- Export as PNG (raster image)
- Export as SVG (vector format)
- Export with/without background
- Configurable resolution
- Copy to clipboard

### 4.8 Accessibility Requirements

#### 4.8.1 Keyboard Navigation
- Tab: Focus next node
- Shift+Tab: Focus previous node
- Arrow keys: Pan viewport
- +/-: Zoom in/out
- Enter/Space: Select focused node
- Escape: Clear selection

#### 4.8.2 Screen Reader Support
- ARIA labels for nodes and edges
- Announce selection changes
- Provide text alternative for graph structure
- Keyboard-accessible controls

#### 4.8.3 Visual Accessibility
- WCAG AA contrast ratios
- Configurable color schemes for color blindness
- Focus indicators
- Optional high-contrast mode

---

## 5. Technical Architecture

### 5.1 Three-Layer Architecture

```
┌─────────────────────────────────────┐
│      Rendering Layer                │
│   (Three.js/WebGL + React)          │
│  - Visual themes                    │
│  - Animation engine                 │
│  - Event handling                   │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│      Layout Engine                  │
│   (d3-force, elkjs, etc.)           │
│  - Position calculation             │
│  - Force simulation                 │
│  - Layout algorithms                │
└─────────────────────────────────────┘
            ↓
┌─────────────────────────────────────┐
│      Data Layer                     │
│   (Normalization & State)           │
│  - Input validation                 │
│  - Graph data structure             │
│  - State management                 │
└─────────────────────────────────────┘
```

### 5.2 Technology Stack

#### 5.2.1 Core Dependencies
- **React** 18+ (peer dependency)
- **Three.js** r150+ - WebGL rendering and 3D graphics
- **d3-force** - Force-directed layout calculations
- **elkjs** - Hierarchical layout engine
- **graphology** - Graph data structure and algorithms

#### 5.2.2 Optional Dependencies
- **react-spring** or **framer-motion** - DOM-based animations
- **zustand** or **jotai** - Internal state management
- **@react-three/fiber** - React renderer for Three.js (evaluate)

#### 5.2.3 Development Tools
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Vitest** - Unit testing
- **Storybook** - Component documentation
- **Playwright** - E2E testing

### 5.3 Component Structure

```
reticulum/
├── src/
│   ├── components/
│   │   ├── Reticulum.tsx           # Main component
│   │   ├── GraphCanvas.tsx         # WebGL canvas container
│   │   ├── Controls.tsx            # Pan/zoom UI controls
│   │   └── Tooltip.tsx             # Node/edge tooltip
│   ├── layouts/
│   │   ├── force-directed.ts
│   │   ├── hierarchical.ts
│   │   └── layout-types.ts
│   ├── themes/
│   │   ├── constellation.ts
│   │   ├── minimal.ts
│   │   ├── neural.ts
│   │   └── theme-types.ts
│   ├── renderers/
│   │   ├── webgl-renderer.ts       # Three.js setup
│   │   ├── node-renderer.ts
│   │   └── edge-renderer.ts
│   ├── utils/
│   │   ├── data-normalization.ts
│   │   ├── performance.ts
│   │   └── accessibility.ts
│   └── index.ts
```

### 5.4 Data Flow

1. **Input**: User provides graph data + configuration
2. **Normalization**: Validate and transform into internal format
3. **Layout Calculation**: Compute node positions (may use Web Worker)
4. **Rendering Setup**: Initialize Three.js scene with theme
5. **Initial Render**: Draw nodes and edges
6. **Interaction Loop**: Handle events, update state, re-render
7. **Animation**: RAF loop for continuous effects

### 5.5 Performance Strategy

#### 5.5.1 Rendering Optimizations
- Use instanced meshes for nodes of same type
- Batch draw calls by material type
- Implement frustum culling
- Use simplified geometries for distant nodes (LOD)
- Limit particle effects based on visible nodes

#### 5.5.2 Layout Optimizations
- Run layout calculations in Web Worker
- Progressive layout: show partial results, then refine
- Cache layout results when data unchanged
- Use Barnes-Hut approximation for force calculations
- Implement early stopping for force simulation

#### 5.5.3 Memory Management
- Pool and reuse geometries/materials
- Dispose of unused Three.js objects
- Implement virtual scrolling for large legends
- Lazy-load theme assets

---

## 6. Non-Functional Requirements

### 6.1 Performance Benchmarks
- Initial render < 500ms for 1,000 nodes
- Smooth 60 FPS interaction for < 1,000 nodes
- Support 100,000+ nodes with acceptable degradation
- Bundle size < 500KB (minified + gzipped)

### 6.2 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Android)

### 6.3 Reliability
- Graceful degradation when WebGL unavailable
- Error boundaries for React crashes
- Input validation with helpful error messages
- No memory leaks during extended use

### 6.4 Developer Experience
- Clear TypeScript types for all APIs
- Comprehensive JSDoc comments
- Intuitive prop names and defaults
- Warning messages for common mistakes
- Hot reload support during development

### 6.5 Documentation Requirements
- Getting started guide (< 5 minutes to first graph)
- API reference with all props documented
- Interactive examples for each theme
- Performance tuning guide
- Migration guides from similar libraries
- Accessibility guide

---

## 7. User Interface Specifications

### 7.1 Default Controls UI

When `controls.showUI = true`, display floating control panel:

```
┌─────────────────────────────────┐
│  [🔍−] [🔍+] [⊡] [↻]           │  
└─────────────────────────────────┘
   Zoom   Zoom  Fit  Reset
   Out    In    View Layout
```

### 7.2 Tooltip Design

Default tooltip on node hover:
```
┌─────────────────────────┐
│ Node Label              │
│ ─────────────────────   │
│ Connections: 5          │
│ Group: Engineering      │
└─────────────────────────┘
```

Customizable content via `tooltipContent` prop.

### 7.3 Selection Visual Feedback

- **Selected nodes**: Outline glow in theme accent color
- **Hovered nodes**: Slight scale increase (1.1x)
- **Connected edges**: Highlight when node selected
- **Multi-selection**: Different glow intensity

### 7.4 Responsive Behavior

- **Desktop**: Full interactivity, all features enabled
- **Tablet**: Touch-optimized controls, simplified animations
- **Mobile**: Essential features only, performance mode
- Auto-adjust node/edge sizes based on viewport

---

## 8. MVP Roadmap

### 8.1 Phase 1 (MVP) - 8-12 weeks

**Week 1-2: Foundation**
- Project setup (TypeScript, build config, testing)
- Core data layer (normalization, validation)
- Basic React component structure

**Week 3-4: Rendering Engine**
- Three.js integration
- Basic node/edge rendering (circles and lines)
- Camera controls (pan, zoom)

**Week 5-6: Layout Algorithms**
- Force-directed layout (d3-force)
- Hierarchical layout (elkjs)
- Layout configuration API

**Week 7-8: Themes**
- Constellation theme (complete)
- Minimal/Corporate theme (complete)
- Neural Network theme (complete)
- Theme system architecture

**Week 9-10: Interactivity**
- Node selection (single + multi)
- Click/hover event handlers
- Tooltip component
- Basic keyboard navigation

**Week 11-12: Polish & Documentation**
- Performance optimization pass
- Storybook documentation
- README and getting started guide
- npm package setup and publish

**MVP Deliverables:**
- Working component with 3 themes
- 2 layout algorithms
- Essential interactivity
- Published npm package
- Basic documentation site

### 8.2 Phase 2 (Enhancement) - 6-8 weeks

**Features:**
- 2 additional themes (Organic, Metro)
- Circular and radial layouts
- Semantic zoom clustering
- Advanced filtering system
- Export to PNG/SVG
- Performance optimizations (100K+ nodes)
- Enhanced accessibility
- Animation controls

**Deliverables:**
- 5 total themes
- 4 layout algorithms
- Export functionality
- Comprehensive documentation
- Performance benchmarks published

### 8.3 Phase 3 (Community & Ecosystem) - Ongoing

**Features:**
- Custom theme builder/editor
- Plugin system for extensions
- Community theme marketplace
- Advanced analytics (centrality, clustering)
- Time-based animations
- Graph diffing/comparison
- Real-time updates API

**Community Goals:**
- 1,000+ GitHub stars
- 10+ community themes
- Regular release cadence
- Active Discord/forum

---

## 9. Go-to-Market Strategy

### 9.1 Launch Plan

**Pre-Launch (2 weeks before):**
- Soft launch on Twitter/LinkedIn
- Reach out to data viz community influencers
- Submit to React Newsletter
- Create demo videos for each theme

**Launch Day:**
- Publish to npm
- Post on Reddit (r/reactjs, r/dataisbeautiful, r/programming)
- Hacker News submission
- Product Hunt launch
- Blog post on personal/company blog

**Post-Launch (Ongoing):**
- Weekly social media showcases of community graphs
- Write integration guides (Next.js, Remix, etc.)
- Conference talk submissions
- Tutorial videos on YouTube

### 9.2 Documentation Site

**Must-Have Pages:**
- Home (hero with live demo)
- Getting Started (installation, first graph)
- API Reference (searchable)
- Themes Gallery (interactive previews)
- Examples (10+ real-world use cases)
- Performance Guide
- Changelog

**Tech Stack:**
- Next.js or Vite + React
- MDX for documentation
- Live code editor (CodeSandbox embeds)
- Algolia for search

### 9.3 Marketing Channels

1. **GitHub**: Quality README, good first issues, contributor guide
2. **npm**: Comprehensive package description, keywords
3. **Twitter/X**: Regular updates, community highlights
4. **Dev.to/Medium**: Technical deep-dives, tutorials
5. **YouTube**: Video tutorials, theme showcases
6. **Conferences**: React Summit, D3 Unconf, data viz meetups

---

## 10. Success Criteria & Metrics

### 10.1 Quantitative Metrics

**Adoption Metrics:**
- npm downloads: 1,000+/month by Month 6
- GitHub stars: 500+ by Month 6
- Active forks: 50+ by Month 6
- Documentation page views: 10,000+/month

**Performance Metrics:**
- Render 1,000 nodes in < 100ms
- Maintain 60 FPS with < 1,000 nodes
- Bundle size < 500KB gzipped
- Time to interactive < 1 second

**Quality Metrics:**
- Test coverage > 80%
- Zero critical bugs in production
- < 5% error rate from telemetry
- 95%+ user satisfaction (surveys)

### 10.2 Qualitative Success Indicators

- Featured in React newsletter/ecosystem roundups
- Positive sentiment in community discussions
- Companies using in production (case studies)
- Community contributions (PRs, themes, plugins)
- Speaking opportunities at conferences
- Recognition from data viz community

### 10.3 Key Risks & Mitigation

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Performance issues with large graphs | High | Medium | Extensive benchmarking, WebGL optimization, early LOD implementation |
| Low adoption due to niche use case | High | Medium | Diverse use cases in docs, cross-promote in data viz communities |
| Complexity scares away beginners | Medium | Low | Excellent getting started guide, video tutorials, templates |
| Competing libraries add similar features | Medium | Medium | Focus on design quality differentiation, community building |
| Browser compatibility issues | Medium | Low | Comprehensive testing, graceful degradation |
| Maintenance burden without funding | High | Medium | Build community early, keep scope manageable, consider sponsorship |

---

## 11. Future Considerations

### 11.1 Potential Premium Features
- Advanced analytics dashboard
- Collaboration features (shared graphs)
- Cloud rendering for extra-large graphs
- White-label licensing
- Priority support

### 11.2 Integration Opportunities
- Figma plugin for designers
- VS Code extension for developers
- Observable notebooks integration
- Jupyter notebook widget
- Notion/Confluence embeds

### 11.3 Long-Term Vision
Reticulum becomes the default choice for graph visualization in React applications, known for making data beautiful with minimal effort. A thriving ecosystem of community themes and plugins extends its capabilities while maintaining core simplicity. Recognition as a design-forward alternative in the data visualization space.

---

## 12. Appendix

### 12.1 Competitive Analysis

**react-force-graph:**
- Pros: Mature, feature-rich, good performance
- Cons: Complex API, requires extensive styling work, dated visuals
- Differentiation: Reticulum's themes provide instant aesthetic value

**cytoscape.js:**
- Pros: Powerful, extensive layout options, large ecosystem
- Cons: Not React-native, imperative API, steep learning curve
- Differentiation: Modern React API, better defaults, simpler for common cases

**vis.js:**
- Pros: Comprehensive, stable, no dependencies
- Cons: Older codebase, limited customization, performance issues at scale
- Differentiation: Modern tech stack, WebGL performance, component architecture

### 12.2 Technical Research

**WebGL vs Canvas vs SVG:**
- WebGL: Best for 10,000+ nodes, hardware-accelerated, complex setup
- Canvas: Good middle ground, easier than WebGL, limited by CPU
- SVG: Easy DOM manipulation, poor performance > 1,000 nodes
- **Decision**: WebGL via Three.js for performance, with Canvas fallback

**Layout Algorithm Research:**
- Force-directed: Most versatile, good for general networks
- Hierarchical: Best for trees, clear parent-child relationships
- Community detection: Group related nodes automatically
- **Decision**: Start with force + hierarchical, add others in Phase 2

### 12.3 Open Questions

1. Should themes be loaded dynamically to reduce bundle size?
2. What's the right balance between theme presets and customization?
3. How to handle graph updates (add/remove nodes) efficiently?
4. Should we support server-side rendering for initial layout?
5. What's the plugin architecture for community extensions?

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Owner**: Product Team  
**Status**: Draft for Review


# Reticulum PRD - Open Questions Resolution

## Addressing Open Questions

### 1. Should themes be loaded dynamically to reduce bundle size?

**Decision: Hybrid Approach with Dynamic Loading**

**Rationale:**
- Bundle size is critical for React libraries (target: <500KB gzipped)
- Themes contain substantial assets (shaders, textures, animations)
- Most users will only use 1-2 themes in production
- Developer experience matters - shouldn't require complex config

**Implementation:**

```typescript
// Approach A: Static imports (included in bundle)
import { Reticulum } from 'reticulum';
import 'reticulum/themes/constellation'; // Auto-registers

<Reticulum theme="constellation" ... />

// Approach B: Dynamic imports (code-splitting)
import { Reticulum } from 'reticulum';

<Reticulum 
  theme={async () => import('reticulum/themes/constellation')}
  ... 
/>

// Approach C: CDN loading (for demos/prototypes)
<Reticulum 
  theme="constellation"
  themeLoader="cdn" // Loads from unpkg/jsdelivr
  ... 
/>
```

**Bundle Strategy:**
- **Core package** (~150KB): Engine, base renderer, minimal theme
- **Individual themes** (~50-100KB each): Lazy-loadable modules
- **All-themes bundle** (~500KB): Optional convenience import
- **Minimal theme**: Always included as fallback

**Technical Details:**
```typescript
// Internal theme registry
class ThemeRegistry {
  private themes = new Map<string, Theme | Promise<Theme>>();
  
  async load(name: string): Promise<Theme> {
    if (this.themes.has(name)) {
      return await this.themes.get(name);
    }
    
    // Dynamic import with error handling
    try {
      const module = await import(`./themes/${name}`);
      this.themes.set(name, module.default);
      return module.default;
    } catch (error) {
      console.warn(`Theme "${name}" not found, using minimal`);
      return this.themes.get('minimal');
    }
  }
}
```

**Documentation:**
```markdown
# Bundle Size Optimization

## Automatic Code Splitting (Recommended)
// Webpack/Vite will automatically code-split
import { Reticulum } from 'reticulum/core';
import constellation from 'reticulum/themes/constellation';

## Manual Lazy Loading
const theme = await import('reticulum/themes/neural');
<Reticulum theme={theme} ... />

## All Themes (Prototyping Only)
import { Reticulum } from 'reticulum/all-themes';
```

---

### 2. What's the right balance between theme presets and customization?

**Decision: 80/20 Rule - Presets for 80% of needs, Customization for the 20%**

**Philosophy:**
- **Themes should be opinionated** - that's the value proposition
- **Customization should be surgical** - override specific aspects, not rebuild everything
- **Escape hatches required** - power users need full control when needed

**Three-Tier Customization System:**

#### Tier 1: Theme Selection (No Customization)
```jsx
// Zero config - just choose a theme
<Reticulum 
  data={graph}
  theme="constellation"
  layout="force-directed"
/>
```
**Use case:** Quick prototypes, demos, simple visualizations (70% of users)

#### Tier 2: Theme Overrides (Surgical Customization)
```jsx
// Override specific visual properties
<Reticulum 
  data={graph}
  theme="constellation"
  customization={{
    // Function-based overrides
    nodeColor: (node) => node.type === 'hub' ? '#ff0000' : undefined,
    nodeSize: (node) => node.connections * 2,
    edgeWidth: (edge) => edge.weight,
    
    // Direct overrides
    backgroundColor: '#000033',
    
    // Theme variant
    palette: 'warm', // pre-defined color variations
  }}
/>
```
**Use case:** Brand customization, data-driven styling (25% of users)

#### Tier 3: Full Control (Custom Renderers)
```jsx
// Complete control over rendering
<Reticulum 
  data={graph}
  theme="custom"
  renderers={{
    node: (node, context) => {
      // Custom Three.js geometry/material
      const geometry = new THREE.SphereGeometry(node.size);
      const material = new THREE.MeshPhongMaterial({...});
      return new THREE.Mesh(geometry, material);
    },
    edge: (edge, context) => {
      // Custom edge rendering
      // ...
    }
  }}
/>
```
**Use case:** Highly specialized visualizations, research projects (5% of users)

**Theme Variant System:**

Each theme includes built-in variants to handle common customizations without breaking the aesthetic:

```typescript
interface ThemeVariant {
  name: string;
  palette: ColorPalette;
  intensity: 'subtle' | 'normal' | 'bold';
  animation: 'minimal' | 'normal' | 'enhanced';
}

// Usage
<Reticulum 
  theme="constellation"
  variant="warm-bold" // Pre-configured variation
/>

// Available variants per theme:
// constellation: default, warm, cool, monochrome
// neural: default, pastel, neon, dark
// minimal: default, brand, high-contrast
```

**Customization Guardrails:**

To prevent users from destroying theme aesthetics:

```typescript
// Validation and warnings
customization={{
  nodeColor: (node) => '#ff0000', // OK
  edgeColor: () => '#00ff00',     // Warning: High contrast with background
  backgroundColor: '#ffffff',      // Error: Breaks constellation theme
}}

// Console output:
// ⚠️ Warning: Edge colors have low contrast with background in constellation theme
// ❌ Error: Light backgrounds incompatible with constellation theme, using default
```

**Documentation Strategy:**
- **Theme gallery**: Show each theme with 3-5 common customization examples
- **Customization cookbook**: 20+ recipes for common modifications
- **Theme anatomy guide**: Explain what makes each theme work (which parts are safe to modify)
- **Migration guide**: "If you need X customization, consider Y theme instead"

---

### 3. How to handle graph updates (add/remove nodes) efficiently?

**Decision: Smart Diffing with Configurable Update Strategies**

**Challenge:**
- Graph updates can involve adding/removing/modifying nodes and edges
- Recalculating entire layout is expensive
- Need smooth transitions without jarring repositioning
- Performance must scale with update size, not total graph size

**Update Strategy Options:**

#### Strategy 1: Incremental Layout (Default)
```jsx
<Reticulum 
  data={graph}
  updateStrategy="incremental" // default
/>
```

**Behavior:**
- New nodes: Added near connected neighbors with spring animation
- Removed nodes: Fade out, neighbors re-stabilize
- Modified nodes: Update in place
- Layout: Only reheat affected region of force simulation

**Implementation:**
```typescript
class IncrementalUpdater {
  update(oldGraph: Graph, newGraph: Graph) {
    const diff = this.computeDiff(oldGraph, newGraph);
    
    // Identify affected region
    const affectedNodes = this.getAffectedRegion(diff, radius = 2);
    
    // Partial layout update
    this.layout.reheat(affectedNodes, temperature = 0.3);
    
    // Animate transitions
    this.animateChanges(diff, duration = 500);
  }
  
  private computeDiff(old: Graph, new: Graph): GraphDiff {
    return {
      addedNodes: new.nodes.filter(n => !old.hasNode(n.id)),
      removedNodes: old.nodes.filter(n => !new.hasNode(n.id)),
      modifiedNodes: // nodes with changed properties
      addedEdges: // ...
      removedEdges: // ...
    };
  }
}
```

**Performance:** O(changes) + O(affected_nodes) - scales with update size

#### Strategy 2: Full Recalculation
```jsx
<Reticulum 
  data={graph}
  updateStrategy="full"
  transitionDuration={1000}
/>
```

**Behavior:**
- Recalculate entire layout from scratch
- Smooth transition from old to new positions
- More stable for major structural changes

**Use case:** Graph structure changes significantly (>20% of nodes)

#### Strategy 3: Stable Layout
```jsx
<Reticulum 
  data={graph}
  updateStrategy="stable"
  stableNodePositions={true}
/>
```

**Behavior:**
- Existing nodes keep their positions
- New nodes inserted with fixed positions (user provides) or near neighbors
- No layout recalculation

**Use case:** Real-time updates, streaming data, user has manually arranged nodes

#### Strategy 4: Animated Morphing
```jsx
<Reticulum 
  data={graph}
  updateStrategy="morph"
  morphDuration={800}
/>
```

**Behavior:**
- Compute both old and new layouts fully
- Smoothly interpolate between them
- Best visual experience, most expensive

**Use case:** Presentations, data storytelling, small-medium graphs

**Smart Strategy Selection:**

```jsx
<Reticulum 
  data={graph}
  updateStrategy="auto" // Automatically choose based on change magnitude
  updateConfig={{
    incrementalThreshold: 0.2,  // <20% changes → incremental
    fullRecalcThreshold: 0.5,   // >50% changes → full
    enableSmartBatching: true,  // Batch rapid updates
  }}
/>
```

**Batching for Rapid Updates:**

```typescript
class UpdateBatcher {
  private pendingUpdates: GraphData[] = [];
  private batchTimeout: NodeJS.Timeout;
  
  scheduleUpdate(newData: GraphData) {
    this.pendingUpdates.push(newData);
    
    clearTimeout(this.batchTimeout);
    this.batchTimeout = setTimeout(() => {
      this.flush();
    }, 100); // Batch updates within 100ms
  }
  
  private flush() {
    const latestData = this.pendingUpdates[this.pendingUpdates.length - 1];
    this.pendingUpdates = [];
    this.applyUpdate(latestData);
  }
}
```

**Event Animations for Special Updates:**

```jsx
<Reticulum 
  data={graph}
  onGraphUpdate={(event) => {
    // Custom animations for different update types
    if (event.type === 'nodes_added') {
      return {
        animation: 'ripple',
        highlightNew: true,
        duration: 800,
      };
    }
  }}
/>
```

**Pre-built event animations:**
- `ripple`: Expanding wave from new nodes
- `pulse`: Glow effect on changed elements
- `attract`: New nodes fly in from outside
- `grow`: Scale up from zero
- `none`: Instant updates

**Performance Monitoring:**

```jsx
<Reticulum 
  data={graph}
  performanceMode="auto"
  onPerformanceWarning={(metrics) => {
    console.warn('Update took', metrics.duration, 'ms');
    // Automatically downgrade to simpler update strategy
  }}
/>
```

**API for Programmatic Control:**

```jsx
const graphRef = useRef();

// Explicit update control
graphRef.current.updateGraph(newData, {
  strategy: 'incremental',
  transitionDuration: 500,
  animateNew: true,
  preservePositions: ['node1', 'node2'], // Pin specific nodes
});

// Batch multiple updates
graphRef.current.batchUpdate(() => {
  graphRef.current.addNodes([...]);
  graphRef.current.removeNodes([...]);
  graphRef.current.updateEdges([...]);
}); // Single transition for all changes
```

---

### 4. Should we support server-side rendering for initial layout?

**Decision: Yes, with Progressive Enhancement Strategy**

**Rationale:**
- **SEO benefits**: Graph metadata visible to crawlers
- **Performance**: Faster perceived load time, especially for large graphs
- **Accessibility**: Static fallback for users without JavaScript
- **Use cases**: Documentation sites, public dashboards, research publications

**Three-Level SSR Support:**

#### Level 1: SSR-Safe React Component (Phase 1)
```jsx
// No errors during SSR, hydrates on client
import { Reticulum } from 'reticulum';

// In Next.js
export default function Page({ graphData }) {
  return (
    <Reticulum 
      data={graphData}
      theme="constellation"
      ssr={{ 
        enabled: true,
        strategy: 'placeholder' 
      }}
    />
  );
}
```

**Behavior:**
- Server: Renders placeholder with loading state
- Client: Full interactive graph after hydration
- No layout shift (reserved space)

#### Level 2: Static SVG Preview (Phase 2)
```jsx
<Reticulum 
  data={graphData}
  theme="minimal"
  ssr={{ 
    enabled: true,
    strategy: 'static-svg',
    cacheLayout: true 
  }}
/>
```

**Behavior:**
- Server: Pre-calculates layout, renders static SVG
- Client: Enhances with WebGL + interactivity
- Graceful fallback: SVG remains if WebGL fails

**Implementation:**
```typescript
// Server-side layout calculation
import { computeLayout } from 'reticulum/layout';

export async function getServerSideProps({ params }) {
  const graphData = await fetchGraphData(params.id);
  
  // Pre-calculate layout (using Node.js compatible algorithm)
  const layout = await computeLayout(graphData, {
    algorithm: 'force-directed',
    iterations: 300, // More iterations for stable layout
  });
  
  return {
    props: {
      graphData,
      precomputedLayout: layout,
    },
  };
}

// Component
<Reticulum 
  data={graphData}
  initialLayout={precomputedLayout} // Skip client-side calculation
  ssr={{ strategy: 'static-svg' }}
/>
```

#### Level 3: Pre-rendered Image (Phase 2)
```jsx
<Reticulum 
  data={graphData}
  ssr={{ 
    enabled: true,
    strategy: 'image',
    imageFormat: 'png', // or 'webp'
    quality: 0.8,
  }}
/>
```

**Behavior:**
- Build time: Renders high-quality image
- Server: Serves image with metadata
- Client: Progressive enhancement to interactive

**Use case:** Static site generation (Next.js, Gatsby), documentation

**SSR Configuration API:**

```typescript
interface SSRConfig {
  enabled: boolean;
  strategy: 'placeholder' | 'static-svg' | 'image';
  
  // Layout caching
  cacheLayout?: boolean;
  layoutCacheKey?: string;
  
  // Static rendering options
  imageFormat?: 'png' | 'webp' | 'svg';
  quality?: number; // 0-1
  width?: number;
  height?: number;
  
  // Fallback behavior
  fallbackText?: string; // Accessible description
  showGraphSummary?: boolean; // Node/edge counts, etc.
}
```

**Layout Caching Strategy:**

```typescript
// Redis/KV store for layout caching
const layoutCache = {
  async get(graphHash: string) {
    return await redis.get(`layout:${graphHash}`);
  },
  
  async set(graphHash: string, layout: Layout) {
    await redis.set(`layout:${graphHash}`, layout, {
      ex: 86400, // 24 hour TTL
    });
  }
};

// Compute hash of graph structure
function computeGraphHash(data: GraphData): string {
  const structure = {
    nodeCount: data.nodes.length,
    edgeCount: data.edges.length,
    nodeIds: data.nodes.map(n => n.id).sort(),
    edges: data.edges.map(e => `${e.source}-${e.target}`).sort(),
  };
  return hash(JSON.stringify(structure));
}
```

**Progressive Enhancement Pattern:**

```tsx
// Automatic progressive enhancement
function Reticulum({ data, ssr, ...props }) {
  const [isClient, setIsClient] = useState(false);
  const [isWebGLAvailable, setIsWebGLAvailable] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    setIsWebGLAvailable(detectWebGL());
  }, []);
  
  // SSR: render static content
  if (!isClient) {
    return <StaticGraphPreview data={data} ssr={ssr} />;
  }
  
  // Client without WebGL: render Canvas fallback
  if (!isWebGLAvailable) {
    return <CanvasGraph data={data} {...props} />;
  }
  
  // Full interactive WebGL graph
  return <WebGLGraph data={data} {...props} />;
}
```

**Accessibility for SSR:**

```tsx
// Static fallback includes structured data
<div className="graph-ssr-container">
  {/* Visual preview */}
  <img src={prerenderedImage} alt="Graph visualization" />
  
  {/* Structured data for screen readers */}
  <details className="sr-only">
    <summary>Graph structure ({nodeCount} nodes, {edgeCount} edges)</summary>
    <ul>
      {nodes.map(node => (
        <li key={node.id}>
          {node.label}: Connected to {node.connections.join(', ')}
        </li>
      ))}
    </ul>
  </details>
  
  {/* Machine-readable JSON-LD */}
  <script type="application/ld+json">
    {JSON.stringify(graphStructuredData)}
  </script>
</div>
```

**Framework-Specific Guides:**

Documentation will include specific guides for:
- **Next.js**: App Router and Pages Router patterns
- **Remix**: Loader + SSR configuration
- **Gatsby**: Build-time rendering
- **Astro**: Island architecture integration
- **SvelteKit**: +page.server.js patterns

**Performance Considerations:**

```typescript
// Limit SSR layout calculation time
const SSR_LAYOUT_TIMEOUT = 2000; // 2 seconds max

async function computeServerLayout(data: GraphData) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), SSR_LAYOUT_TIMEOUT);
  
  try {
    const layout = await computeLayout(data, {
      signal: controller.signal,
      maxIterations: 200, // Limit iterations for SSR
    });
    clearTimeout(timeout);
    return layout;
  } catch (error) {
    if (error.name === 'AbortError') {
      console.warn('SSR layout timed out, using client-side calculation');
      return null;
    }
    throw error;
  }
}
```

**Summary:**
- Phase 1: SSR-safe component with placeholder
- Phase 2: Static SVG preview with pre-calculated layouts
- Full support for modern React frameworks
- Progressive enhancement: content is always accessible
- Performance budget: <2s for server-side layout calculation

---

### 5. What's the plugin architecture for community extensions?

**Decision: Hooks-Based Plugin System with Theme/Layout/Renderer Extensions**

**Goals:**
- Enable community contributions without forking
- Maintain core library stability and bundle size
- Allow plugins for themes, layouts, algorithms, and behaviors
- Ensure plugins can't break core functionality

**Plugin Architecture:**

```typescript
interface Plugin {
  name: string;
  version: string;
  type: 'theme' | 'layout' | 'algorithm' | 'behavior' | 'tool';
  
  // Lifecycle hooks
  install?: (reticulum: ReticulumInstance) => void;
  uninstall?: () => void;
  
  // Dependencies
  requires?: string[]; // Other plugins
  peerDependencies?: Record<string, string>;
}
```

**Plugin Types & Examples:**

#### 1. Theme Plugins
```typescript
// community-theme-cyberpunk.ts
import { defineTheme } from 'reticulum/plugin';

export default defineTheme({
  name: 'cyberpunk',
  version: '1.0.0',
  
  config: {
    nodes: {
      shape: 'hexagon',
      baseColor: '#00ffff',
      glowIntensity: 0.8,
    },
    edges: {
      style: 'neon',
      pulseSpeed: 2.0,
    },
    background: {
      type: 'gradient',
      colors: ['#000033', '#330033', '#000000'],
    },
    effects: {
      scanlines: true,
      chromatic: 0.002,
    }
  },
  
  // Custom renderers (optional)
  renderers: {
    node: (node, context) => {
      // Custom Three.js rendering
    },
  },
  
  // Custom shaders (optional)
  shaders: {
    vertex: `...`,
    fragment: `...`,
  }
});

// Usage
import cyberpunk from 'reticulum-theme-cyberpunk';

<Reticulum 
  data={graph}
  theme={cyberpunk}
/>
```

#### 2. Layout Algorithm Plugins
```typescript
// community-layout-treemap.ts
import { defineLayout } from 'reticulum/plugin';

export default defineLayout({
  name: 'treemap',
  version: '1.0.0',
  
  compute: async (graph: Graph, options: LayoutOptions) => {
    // Algorithm implementation
    return {
      nodes: graph.nodes.map(node => ({
        id: node.id,
        x: /* calculated position */,
        y: /* calculated position */,
      })),
    };
  },
  
  // Configuration schema
  options: {
    padding: { type: 'number', default: 5 },
    sortBy: { type: 'string', default: 'size' },
  },
  
  // Metadata
  metadata: {
    description: 'Treemap layout for hierarchical data',
    bestFor: ['hierarchical', 'weighted'],
    worstFor: ['cyclic'],
  }
});

// Usage
import treemap from 'reticulum-layout-treemap';

<Reticulum 
  data={graph}
  layout={treemap}
  layoutOptions={{ padding: 10 }}
/>
```

#### 3. Behavior Plugins
```typescript
// community-plugin-minimap.ts
import { definePlugin } from 'reticulum/plugin';

export default definePlugin({
  name: 'minimap',
  version: '1.0.0',
  type: 'behavior',
  
  install(reticulum) {
    // Add minimap UI
    const minimap = createMinimapComponent();
    reticulum.addOverlay(minimap, { position: 'bottom-right' });
    
    // Listen to graph events
    reticulum.on('viewport:change', (viewport) => {
      minimap.updateViewport(viewport);
    });
  },
  
  uninstall() {
    // Cleanup
  },
  
  // Configuration
  options: {
    size: { type: 'number', default: 150 },
    opacity: { type: 'number', default: 0.8 },
  }
});

// Usage
import minimap from 'reticulum-plugin-minimap';

<Reticulum 
  data={graph}
  plugins={[minimap]}
  pluginConfig={{
    minimap: { size: 200 }
  }}
/>
```

#### 4. Tool Plugins
```typescript
// community-plugin-path-finder.ts
import { definePlugin } from 'reticulum/plugin';

export default definePlugin({
  name: 'path-finder',
  version: '1.0.0',
  type: 'tool',
  
  install(reticulum) {
    // Add tool to toolbar
    reticulum.addTool({
      id: 'find-path',
      icon: 'route',
      label: 'Find Path',
      onClick: () => {
        this.startPathFinding(reticulum);
      }
    });
  },
  
  startPathFinding(reticulum) {
    let startNode = null;
    
    reticulum.setMode('path-finding');
    
    reticulum.once('node:click', (node) => {
      startNode = node;
      reticulum.once('node:click', (endNode) => {
        const path = this.findShortestPath(startNode, endNode);
        reticulum.highlightPath(path);
      });
    });
  }
});
```

**Plugin Registry & Discovery:**

```typescript
// Official registry at reticulum.dev/plugins
interface PluginRegistry {
  search(query: string): Plugin[];
  getByType(type: PluginType): Plugin[];
  getPopular(): Plugin[];
  install(name: string): Promise<Plugin>;
}

// CLI for plugin management
// $ npx reticulum add minimap
// $ npx reticulum add theme-cyberpunk
// $ npx reticulum list
```

**Plugin Hooks API:**

```typescript
// Core hooks available to plugins
interface ReticulumHooks {
  // Lifecycle
  'init': (instance: Reticulum) => void;
  'before:render': (scene: Scene) => void;
  'after:render': (scene: Scene) => void;
  'destroy': () => void;
  
  // Graph events
  'graph:update': (diff: GraphDiff) => void;
  'layout:start': (algorithm: string) => void;
  'layout:complete': (positions: NodePositions) => void;
  
  // Interaction events
  'node:click': (node: Node, event: Event) => void;
  'node:hover': (node: Node | null) => void;
  'node:drag': (node: Node, position: Vector2) => void;
  'edge:click': (edge: Edge, event: Event) => void;
  'viewport:change': (viewport: Viewport) => void;
  'selection:change': (selected: Node[]) => void;
  
  // Custom events
  'custom': (eventName: string, data: any) => void;
}

// Plugin usage
plugin.install(reticulum) {
  reticulum.on('node:click', (node) => {
    console.log('Node clicked:', node);
  });
  
  reticulum.emit('custom', 'my-event', { data: 123 });
}
```

**Plugin Composition:**

```jsx
// Compose multiple plugins
import minimap from 'reticulum-plugin-minimap';
import pathFinder from 'reticulum-plugin-path-finder';
import clustering from 'reticulum-plugin-clustering';
import cyberpunk from 'reticulum-theme-cyberpunk';

<Reticulum 
  data={graph}
  theme={cyberpunk}
  plugins={[
    minimap,
    pathFinder,
    clustering({ method: 'louvain' })
  ]}
/>
```

**Plugin Safety & Sandboxing:**

```typescript
// Plugin validator
class PluginValidator {
  validate(plugin: Plugin): ValidationResult {
    const errors = [];
    
    // Check required fields
    if (!plugin.name || !plugin.version) {
      errors.push('Missing name or version');
    }
    
    // Validate version format
    if (!semver.valid(plugin.version)) {
      errors.push('Invalid semver version');
    }
    
    // Check for dangerous operations
    if (this.containsDangerousCode(plugin)) {
      errors.push('Plugin contains potentially dangerous code');
    }
    
    return { valid: errors.length === 0, errors };
  }
  
  private containsDangerousCode(plugin: Plugin): boolean {
    // Scan for eval, Function constructor, etc.
    const code = plugin.toString();
    return /eval|Function\(|document\.write/.test(code);
  }
}

// Automatic validation on plugin load
reticulum.use(plugin, { 
  validate: true,
  sandboxed: true, // Limit plugin capabilities
  timeout: 5000,   // Kill plugin if initialization takes too long
});
```

**Plugin Development Kit (PDK):**

```bash
# CLI for creating plugins
$ npx create-reticulum-plugin

✔ Plugin type? › theme
✔ Plugin name? › aurora
✔ Author? › Your Name
✔ License? › MIT

Creating plugin scaffolding...
✓ Created reticulum-theme-aurora/
✓ Installed dependencies
✓ Generated TypeScript types

Next steps:
  cd reticulum-theme-aurora
  npm run dev    # Start development server
  npm run build  # Build plugin
  npm publish    # Publish to npm
```

**Plugin Template Structure:**

```
reticulum-plugin-example/
├── src/
│   ├── index.ts          # Main plugin entry
│   ├── config.ts         # Configuration schema
│   └── components/       # Optional React components
├── examples/
│   └── demo.tsx          # Usage examples
├── tests/
│   └── plugin.test.ts
├── package.json
├── README.md
└── tsconfig.json
```

**Community Plugin Guidelines:**

Published at `reticulum.dev/docs/plugin-development`:

1. **Naming Convention**: `reticulum-{type}-{name}` (e.g., `reticulum-theme-cyberpunk`)
2. **Required Package.json Fields**:
   ```json
   {
     "name": "reticulum-theme-cyberpunk",
     "keywords": ["reticulum", "plugin", "theme"],
     "peerDependencies": {
       "reticulum": "^1.0.0"
     }
   }
   ```
3. **Testing Requirements**: 80%+ coverage for core functionality
4. **Documentation**: README with installation, usage, screenshots
5. **Licensing**: Must be MIT or compatible
6. **Versioning**: Follow semantic versioning

**Official Plugin Collections:**

Curated sets of plugins for common scenarios:

```bash
# Install plugin collection
$ npm install @reticulum/plugins-essentials

# Includes: minimap, search, export, filters
```

**Plugin Marketplace:**

Website at `plugins.reticulum.dev`:
- Browse plugins by category/popularity
- See live demos of each plugin
- One-click installation commands
- Community ratings and reviews
- Author profiles and verified badges
- Security scan results

**Monetization for Plugin Authors:**

- GitHub Sponsors integration
- Optional paid plugins via Gumroad/Lemon Squeezy
- "Pro" plugin tier with advanced features
- Consulting services directory

**Summary:**
- Hooks-based architecture for flexibility
- Strong typing and validation for safety
- CLI tools for easy plugin creation
- Official registry and marketplace
- Community-driven ecosystem with curation
- Clear guidelines and templates
- Phase 2 feature with Phase 1 groundwork (hook system)

---

## Updated PRD Sections

### 12.3 Open Questions - RESOLVED ✓

All open questions have been addressed with detailed implementation plans:

1. ✅ **Bundle Size**: Hybrid approach with dynamic theme loading
2. ✅ **Customization Balance**: Three-tier system (presets → overrides → full control)
3. ✅ **Graph Updates**: Smart diffing with multiple update strategies
4. ✅ **SSR Support**: Progressive enhancement with three levels of support
5. ✅ **Plugin Architecture**: Hooks-based system with community marketplace

These decisions are now integrated into the product roadmap and technical specifications.