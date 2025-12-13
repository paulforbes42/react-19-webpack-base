# Architecture Documentation

This document describes the architecture, structure, and design patterns used in the React 19 Webpack Base project.

## Project Overview

This is a Single Page Application (SPA) built with React 19, using Webpack for bundling, and Bootstrap/Bootswatch for styling. The application uses HTML5 routing and follows a component-based architecture.

## Technology Stack

- **React 19.1.1** - UI library
- **React Router 7.8.2** - Client-side routing
- **Webpack 5** - Module bundler
- **Bootstrap 5.3.7** - CSS framework
- **Bootswatch (Flatly theme)** - Bootstrap theme
- **Sass/SCSS** - CSS preprocessor
- **Jest** - Testing framework
- **ESLint** - Code linting
- **Docker** - Containerization
- **Nginx** - Web server (production)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── [component-name]/
│       ├── [component-name].jsx
│       └── [component-name].test.jsx
├── views/              # Page-level components (routes)
│   └── [view-name]/
│       ├── [view-name].jsx
│       ├── [view-name].scss
│       └── [view-name].test.jsx
├── hooks/              # Custom React hooks
│   └── [hook-name]/
│       ├── [hook-name].jsx
│       └── [hook-name].test.jsx
├── context/            # React Context providers
│   └── [context-name].jsx
│   └── [context-name].test.jsx
├── routes.jsx          # Route configuration
├── index.jsx           # Application entry point
└── main.scss           # Global styles and imports
```

## Folder Conventions

### Components (`src/components/`)

Reusable UI components that can be used across multiple views. Each component lives in its own folder with:
- `[component-name].jsx` - Component implementation
- `[component-name].test.jsx` - Component tests

**Example:** `src/components/page-header/page-header.jsx`

### Views (`src/views/`)

Page-level components that correspond to routes. Each view lives in its own folder with:
- `[view-name].jsx` - View component
- `[view-name].scss` - View-specific styles
- `[view-name].test.jsx` - View tests

**Example:** `src/views/home/home.jsx`

### Hooks (`src/hooks/`)

Custom React hooks for reusable logic. Each hook lives in its own folder with:
- `[hook-name].jsx` - Hook implementation
- `[hook-name].test.jsx` - Hook tests

**Example:** `src/hooks/use-local-storage/use-local-storage.jsx`

### Context (`src/context/`)

React Context providers for global state management. Context files follow the pattern:
- `[context-name].jsx` - Context definition and provider
- `[context-name].test.jsx` - Context tests

**Example:** `src/context/color-mode-context.jsx`

## Routing Architecture

The application uses React Router v7 with a `createBrowserRouter` configuration. Routes are defined in `src/routes.jsx`.

### Route Structure

- **Layout Routes**: Routes that use the `SiteLayout` component wrap child routes
- **Standalone Routes**: Routes like `/login` that don't use the layout

### Current Routes

- `/login` - Login view (standalone, no layout)
- `/` - Home view (with layout)
- `/overview` - Overview view (with layout)

### Layout Component

The `SiteLayout` component provides:
- Page header (`PageHeader`)
- Main content area (`<Outlet />` for nested routes)
- Page footer (`PageFooter`)

## State Management

### Context API

The application uses React Context API for global state management. Currently implemented:

- **ColorModeContext**: Manages theme (light/dark mode) with persistence via localStorage

### Local State

Components use React hooks (`useState`, `useEffect`) for local component state.

### Custom Hooks

- **useLocalStorage**: Hook for syncing state with localStorage

## Styling Architecture

### Global Styles

- `src/main.scss` - Main stylesheet that imports:
  - Bootswatch Flatly theme variables
  - Bootstrap SCSS
  - Bootswatch Flatly theme
  - View-specific SCSS files (via glob import)

### View Styles

Each view can have its own SCSS file (`[view-name].scss`) that is automatically imported via the glob-import-loader in Webpack.

### Bootstrap Integration

- Uses Bootstrap 5.3.7 components via `react-bootstrap`
- Bootswatch Flatly theme for styling
- Bootstrap utility classes for layout and spacing

## Component Patterns

### Default Export Pattern

Components use default exports:

```jsx
export default function ComponentName() {
  // component code
}
```

### Import Pattern

Components are imported using relative paths:

```jsx
import ComponentName from '../component-name/component-name';
```

### Naming Convention

- Files use kebab-case: `component-name.jsx`
- Components use PascalCase: `ComponentName`
- Folders match component names: `component-name/`

## Testing Architecture

### Test Files

Every component, view, hook, and context has a corresponding test file:
- `[name].test.jsx` - Test file

### Testing Framework

- **Jest** - Test runner
- **@testing-library/react** - React component testing utilities
- **@testing-library/jest-dom** - DOM matchers
- **jsdom** - DOM environment for tests

### Coverage Requirements

The project enforces 100% code coverage:
- Branches: 100%
- Functions: 100%
- Lines: 100%
- Statements: 100%

### Test Patterns

- Use `render()` from `@testing-library/react` for component rendering
- Mock child components when testing layout components
- Use `MemoryRouter` for testing components that use routing

## Build Configuration

### Webpack

- Entry: `src/index.jsx`
- Output: `dist/bundle.js`
- Development: Uses `style-loader` for hot reloading
- Production: Uses `MiniCssExtractPlugin` for CSS extraction
- Source maps enabled in all environments

### Development Server

- Port: 3003
- Hot module replacement enabled
- History API fallback for client-side routing

## Entry Point

`src/index.jsx` is the application entry point:
1. Imports global styles (`main.scss`)
2. Imports route configuration
3. Wraps application in `ColorModeProvider`
4. Renders to DOM root element

## Key Design Decisions

1. **Component Co-location**: Each component/hook/view lives in its own folder with its test file
2. **SCSS Glob Imports**: View styles are automatically imported via Webpack loader
3. **Layout Pattern**: Uses React Router's layout routes for consistent page structure
4. **Context for Global State**: Uses Context API rather than external state management libraries
5. **100% Test Coverage**: Enforces complete test coverage for maintainability

