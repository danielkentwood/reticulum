# Contributing to Reticulum

Thank you for your interest in contributing to Reticulum! We welcome contributions from the community.

## Development Setup

1. **Fork and clone the repository**

```bash
git clone https://github.com/yourusername/reticulum.git
cd reticulum
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

4. **Run Storybook**

```bash
npm run storybook
```

## Development Workflow

### Running Tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Building

```bash
# Build the library
npm run build:lib

# Build Storybook
npm run build-storybook
```

### Linting

```bash
npm run lint
```

## Project Structure

```
reticulum/
├── src/
│   ├── components/     # React components
│   ├── layouts/        # Layout algorithms
│   ├── themes/         # Visual themes
│   ├── renderers/      # WebGL renderers
│   ├── hooks/          # React hooks
│   ├── store/          # State management
│   ├── types/          # TypeScript types
│   ├── utils/          # Utility functions
│   ├── stories/        # Storybook stories
│   └── test/           # Test utilities
├── .storybook/         # Storybook configuration
└── docs/               # Documentation
```

## Adding New Features

### Adding a New Theme

1. Create a new theme file in `src/themes/`:

```typescript
// src/themes/my-theme.ts
import type { Theme } from '../types/graph'

export const myTheme: Theme = {
  name: 'my-theme',
  palette: {
    primary: '#...',
    secondary: '#...',
    // ...
  },
  // ...
}
```

2. Export it from `src/themes/index.ts`

3. Add stories in `src/stories/`

4. Update types if needed

### Adding a New Layout Algorithm

1. Create a new layout file in `src/layouts/`:

```typescript
// src/layouts/my-layout.ts
import type { GraphData, LayoutResult } from '../types/graph'
import type { LayoutOptions } from './layout-types'

export async function runMyLayout(
  data: GraphData,
  options: LayoutOptions,
): Promise<LayoutResult> {
  // Implementation
}
```

2. Integrate with `useLayout` hook

3. Add tests

## Coding Standards

- Follow PEP8 style for Python code (if applicable)
- Use TypeScript for type safety
- Write tests for new features
- Document public APIs with JSDoc comments
- Keep components focused and reusable
- Follow existing code patterns

## Pull Request Process

1. Create a feature branch from `main`:
   ```bash
   git checkout -b feature/my-feature
   ```

2. Make your changes and commit with clear messages:
   ```bash
   git commit -m "Add: new feature description"
   ```

3. Push to your fork:
   ```bash
   git push origin feature/my-feature
   ```

4. Open a Pull Request with:
   - Clear description of changes
   - Link to related issues
   - Screenshots/videos for visual changes
   - Test coverage for new code

5. Address review feedback

6. Once approved, your PR will be merged!

## Commit Message Guidelines

Use conventional commits:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example: `feat: add circular layout algorithm`

## Reporting Issues

When reporting issues, please include:

- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Environment (OS, browser, Node version)
- Screenshots or code examples

## Questions?

Feel free to open an issue for questions or join our community discussions.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

