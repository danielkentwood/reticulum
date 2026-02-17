# CLAUDE.md

## Project Overview

Reticulum is a React component library for graph visualizations, built with WebGL via React Three Fiber. It ships a single `<Reticulum>` component that accepts graph data, a theme, and a layout algorithm.

## Tech Stack

- **Language**: TypeScript (strict mode, ES2022 target)
- **Framework**: React 18/19 (peer dependency)
- **Rendering**: Three.js via `@react-three/fiber` and `@react-three/drei`
- **Layouts**: D3-force (force-directed with optional crossing reduction), graphology (ForceAtlas2, noverlap)
- **State**: Zustand
- **Build**: Vite (library mode, outputs ES + UMD)
- **Tests**: Vitest + jsdom + React Testing Library
- **Storybook**: v8 with `@storybook/react-vite`
- **Linting**: ESLint flat config with typescript-eslint, react-hooks, react-refresh

## Commands

```bash
npm run dev          # Start Vite dev server
npm run build        # Type-check + build library (tsc && vite build)
npm test             # Run vitest in watch mode
npm test -- --run    # Run tests once
npm run lint         # ESLint
npm run storybook    # Storybook on port 6006
```

## Project Structure

```
src/
├── components/      # React components (Reticulum, GraphCanvas, Controls, NodeLabel, Tooltip)
├── renderers/       # WebGL renderers (node, edge, webgl)
├── layouts/         # Layout algorithms (force-directed, forceatlas2, noverlap)
├── themes/          # Visual themes (constellation, minimal, neural)
├── hooks/           # React hooks (useLayout, useSelection, useKeyboardNav)
├── store/           # Zustand store (graph-store.ts)
├── types/           # TypeScript types (graph.ts is the single source of truth)
├── utils/           # Utilities (data-normalization)
├── stories/         # Storybook stories
└── test/            # Test setup
```

## Architecture

- **Entry point**: `src/index.ts` — exports `Reticulum` component, types, themes, and utils
- **Types**: All core types live in `src/types/graph.ts` (Node, Edge, GraphData, Theme, ReticulumProps, etc.)
- **Themes**: Each theme is a `Theme` object in its own file under `src/themes/`, re-exported from `src/themes/index.ts`
- **Layouts**: Async functions in `src/layouts/` that take `GraphData` + options and return `LayoutResult`
- **State**: Single Zustand store in `src/store/graph-store.ts` for selection, hover, and focus state
- **Library build**: Vite library mode; React is externalized as a peer dependency

## Conventions

- Use **conventional commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`
- Tests go next to the source file: `foo.test.ts` alongside `foo.ts`
- TypeScript strict mode is on — no `any` types, use `unknown` for index signatures
- ESM-first (`"type": "module"` in package.json)
- `verbatimModuleSyntax` is enabled — use `import type` for type-only imports
