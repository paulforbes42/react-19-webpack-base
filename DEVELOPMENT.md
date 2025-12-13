# Development Guide

This document provides information about development workflow, conventions, and best practices for the React 19 Webpack Base project.

## Getting Started

### Prerequisites

- Node.js (version compatible with React 19)
- Docker and Docker Compose (for containerized development)
- npm (comes with Node.js)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development Workflows

### Local Development (Docker)

Run the application in Docker:

```bash
docker compose up -d --build
```

Navigate to http://localhost:3003/

### Local Development (Node.js)

Run the development server directly:

```bash
npm run dev
# or
npm start
```

The application will be available at http://localhost:3003/ with hot module replacement enabled.

### Building for Production

Build the production bundle:

```bash
npm run build
```

This creates optimized files in the `dist/` directory.

### Testing

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

### Linting

Check code for linting errors:

```bash
npm run lint
```

## Code Conventions

### File Naming

- **Components**: `kebab-case.jsx` (e.g., `page-header.jsx`)
- **Tests**: `kebab-case.test.jsx` (e.g., `page-header.test.jsx`)
- **SCSS**: `kebab-case.scss` (e.g., `home.scss`)
- **Folders**: `kebab-case/` (e.g., `page-header/`)

### Component Naming

- **Components**: `PascalCase` (e.g., `PageHeader`)
- **Hooks**: `camelCase` starting with `use` (e.g., `useLocalStorage`)
- **Context**: `PascalCase` with `Context` suffix (e.g., `ColorModeContext`)

### Import Organization

1. React imports first
2. Third-party library imports
3. Local component imports (relative paths)
4. Style imports (if any)

Example:

```jsx
import React from 'react';
import { Outlet } from 'react-router';
import Container from 'react-bootstrap/Container';

import PageHeader from '../page-header/page-header';
import PageFooter from '../page-footer/page-footer';
```

### Component Structure

Components should follow this structure:

```jsx
import React from 'react';
// other imports

export default function ComponentName() {
  // component logic
  
  return (
    // JSX
  );
}
```

### Export Pattern

- Use **default exports** for components, views, and hooks
- Use **named exports** for context providers and context objects

### PropTypes

- Use PropTypes for component prop validation
- PropTypes are disabled in test files (via ESLint config)

## Styling Conventions

### SCSS Usage

- View-specific styles go in `[view-name].scss` files
- These are automatically imported via Webpack glob-import-loader
- Use Bootstrap utility classes when possible
- Use SCSS for custom styling needs

### Bootstrap Components

- Import Bootstrap components individually:
  ```jsx
  import Card from 'react-bootstrap/Card';
  import Container from 'react-bootstrap/Container';
  ```

### CSS Classes

- Use Bootstrap utility classes for common styling
- Use semantic class names for custom styles
- Follow BEM-like naming for complex components (optional)

## Testing Conventions

### Test File Structure

Every component, view, hook, and context must have a corresponding test file:

```
component-name/
├── component-name.jsx
└── component-name.test.jsx
```

### Test Requirements

- **100% code coverage** is required
- All tests must pass
- Use descriptive test names

### Testing Patterns

#### Component Testing

```jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import ComponentName from './component-name';

describe('ComponentName', () => {
  it('should render correctly', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

#### Testing with Router

For components that use routing:

```jsx
import { MemoryRouter, Routes, Route } from 'react-router';

render(
  <MemoryRouter initialEntries={['/']}>
    <Routes>
      <Route path="/" element={<ComponentName />} />
    </Routes>
  </MemoryRouter>
);
```

#### Mocking Child Components

When testing layout components, mock child components:

```jsx
jest.mock('../child-component/child-component', () => {
  return function MockChildComponent() {
    return <div>Mock Child</div>;
  };
});
```

### Test Coverage

The project enforces 100% coverage for:
- Branches
- Functions
- Lines
- Statements

## Linting Rules

### ESLint Configuration

- Uses ESLint 9 with flat config
- Extends recommended rules for JavaScript and React
- React version is auto-detected
- PropTypes validation is disabled in test files

### Common Linting Rules

- Use functional components (not class components)
- Follow React Hooks rules
- Use proper import organization
- Avoid unused variables

## Adding New Features

### Adding a New View

1. Create folder: `src/views/[view-name]/`
2. Create component: `[view-name].jsx`
3. Create styles: `[view-name].scss` (optional)
4. Create tests: `[view-name].test.jsx`
5. Add route in `src/routes.jsx`

### Adding a New Component

1. Create folder: `src/components/[component-name]/`
2. Create component: `[component-name].jsx`
3. Create tests: `[component-name].test.jsx`
4. Import and use in parent component

### Adding a New Hook

1. Create folder: `src/hooks/[hook-name]/`
2. Create hook: `[hook-name].jsx` (must start with `use`)
3. Create tests: `[hook-name].test.jsx`
4. Import and use in components

### Adding a New Context

1. Create file: `src/context/[context-name].jsx`
2. Create tests: `src/context/[context-name].test.jsx`
3. Add provider to `src/index.jsx` if needed globally

## Git Workflow

### Branch Naming

- Use descriptive branch names
- Follow team conventions (if any)

### Commit Messages

- Write clear, descriptive commit messages
- Reference issues/tickets if applicable

## Docker Development

### Docker Compose

The `docker-compose.yml` file configures the development environment.

### Building Production Image

Build the production Docker image:

```bash
DOCKER_BUILDKIT=0 docker build -t react-19-webpack-app:latest .
```

Run on port 80:

```bash
docker run -p 80:80 react-19-webpack-app
```

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in `webpack.config.js` or stop the conflicting service
2. **Module not found**: Run `npm install` to ensure all dependencies are installed
3. **Test failures**: Ensure all mocks are properly set up and dependencies are installed
4. **Linting errors**: Run `npm run lint` to see specific issues

### Development Tips

- Use React DevTools browser extension for debugging
- Check browser console for runtime errors
- Use Webpack dev server's overlay for build errors
- Run tests frequently during development

## Scripts Reference

- `npm run build` - Build production bundle
- `npm start` - Start development server
- `npm run dev` - Start development server (alias)
- `npm test` - Run tests
- `npm run lint` - Run ESLint

