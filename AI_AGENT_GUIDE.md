# AI Agent Development Guide

This guide is specifically designed to help AI agents understand how to work effectively with this codebase.

## Quick Reference

### Project Type
- React 19 Single Page Application (SPA)
- Webpack bundler
- Bootstrap/Bootswatch styling
- Jest testing with 100% coverage requirement

### Key Files to Know
- `src/routes.jsx` - All application routes
- `src/index.jsx` - Application entry point
- `src/main.scss` - Global styles
- `webpack.config.js` - Build configuration
- `package.json` - Dependencies and scripts

## Common Tasks

### Task: Add a New Page/View

1. **Create the view folder and files:**
   ```
   src/views/[view-name]/
   ├── [view-name].jsx
   ├── [view-name].scss (optional)
   └── [view-name].test.jsx
   ```

2. **Create the view component** (use `src/views/home/home.jsx` as a template):
   ```jsx
   import React from 'react';
   import Container from 'react-bootstrap/Container';
   
   export default function ViewName() {
     return (
       <Container className="view-name">
         {/* content */}
       </Container>
     );
   }
   ```

3. **Add the route** in `src/routes.jsx`:
   ```jsx
   {
     path: '/view-name',
     element: <ViewName />,
   }
   ```

4. **Create the test file** (use `src/views/home/home.test.jsx` as a template)

5. **Ensure 100% test coverage**

### Task: Add a New Reusable Component

1. **Create the component folder:**
   ```
   src/components/[component-name]/
   ├── [component-name].jsx
   └── [component-name].test.jsx
   ```

2. **Create the component** (use `src/components/page-header/page-header.jsx` as a template):
   ```jsx
   import React from 'react';
   
   export default function ComponentName() {
     return (
       <div>
         {/* component content */}
       </div>
     );
   }
   ```

3. **Create the test file** (use existing component tests as templates)

4. **Import and use** in the parent component:
   ```jsx
   import ComponentName from '../component-name/component-name';
   ```

### Task: Add a New Custom Hook

1. **Create the hook folder:**
   ```
   src/hooks/[hook-name]/
   ├── [hook-name].jsx
   └── [hook-name].test.jsx
   ```

2. **Create the hook** (use `src/hooks/use-local-storage/use-local-storage.jsx` as a template):
   ```jsx
   import { useState, useEffect } from 'react';
   
   export default function useHookName() {
     // hook logic
     return value;
   }
   ```

3. **Create the test file**

4. **Use in components:**
   ```jsx
   import useHookName from '../hooks/use-hook-name/use-hook-name';
   
   function Component() {
     const value = useHookName();
     // ...
   }
   ```

### Task: Add a New Context Provider

1. **Create the context file:**
   ```
   src/context/[context-name].jsx
   src/context/[context-name].test.jsx
   ```

2. **Create the context** (use `src/context/color-mode-context.jsx` as a template):
   ```jsx
   import React, { createContext } from 'react';
   import PropTypes from 'prop-types';
   
   export const ContextName = createContext();
   
   export function ContextNameProvider({ children }) {
     // provider logic
     return (
       <ContextName.Provider value={value}>
         {children}
       </ContextName.Provider>
     );
   }
   
   ContextNameProvider.propTypes = {
     children: PropTypes.node.isRequired
   };
   ```

3. **Add to `src/index.jsx`** if needed globally:
   ```jsx
   <ContextNameProvider>
     <ColorModeProvider>
       {router}
     </ColorModeProvider>
   </ContextNameProvider>
   ```

### Task: Modify Styling

1. **For view-specific styles:** Edit `src/views/[view-name]/[view-name].scss`
   - These are automatically imported via Webpack glob-import-loader

2. **For global styles:** Edit `src/main.scss`

3. **For Bootstrap utilities:** Use Bootstrap classes directly in JSX

### Task: Update Routes

Edit `src/routes.jsx`. Routes can be:
- **Standalone** (no layout): Direct element
- **With layout**: Nested under `SiteLayout` component

## File Naming Rules

**CRITICAL:** Follow these exact patterns:

- **Files**: `kebab-case.jsx` (lowercase with hyphens)
  - ✅ `page-header.jsx`
  - ✅ `use-local-storage.jsx`
  - ❌ `PageHeader.jsx`
  - ❌ `pageHeader.jsx`

- **Folders**: `kebab-case/` (match the file name)
  - ✅ `page-header/`
  - ❌ `PageHeader/`

- **Component names in code**: `PascalCase`
  - ✅ `function PageHeader()`
  - ❌ `function page-header()`

- **Test files**: `[name].test.jsx`
  - ✅ `page-header.test.jsx`

## Code Patterns to Follow

### Component Pattern
```jsx
import React from 'react';
// third-party imports
// local imports

export default function ComponentName() {
  return (
    // JSX
  );
}
```

### Import Order
1. React
2. Third-party libraries (react-router, react-bootstrap, etc.)
3. Local components (relative paths)
4. Styles (if any)

### Bootstrap Component Imports
Import individually, not from main package:
```jsx
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
```

### Testing Pattern
```jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import ComponentName from './component-name';

describe('ComponentName', () => {
  it('should render correctly', () => {
    render(<ComponentName />);
    // assertions
  });
});
```

## Testing Requirements

### Mandatory Requirements

1. **Every component/view/hook/context MUST have a test file**
2. **100% code coverage is enforced** - tests will fail if coverage drops below 100%
3. **All tests must pass** before committing

### Test File Location
- Test file must be in the same folder as the component
- Name: `[component-name].test.jsx`

### Mocking Strategy
- Mock child components when testing layout components
- Use `jest.mock()` for component mocks
- Use `MemoryRouter` for routing tests

### Example Test Structure
```jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import ComponentName from './component-name';

// Mock child components if needed
jest.mock('../child/child', () => {
  return function MockChild() {
    return <div>Mock Child</div>;
  };
});

describe('ComponentName', () => {
  it('should render correctly', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

## Where to Find Examples

### Component Examples
- `src/components/page-header/page-header.jsx` - Simple component
- `src/components/site-layout/site-layout.jsx` - Layout component with routing

### View Examples
- `src/views/home/home.jsx` - View with Bootstrap components
- `src/views/login/login.jsx` - Standalone view (no layout)

### Hook Examples
- `src/hooks/use-local-storage/use-local-storage.jsx` - Custom hook pattern

### Context Examples
- `src/context/color-mode-context.jsx` - Context provider pattern

### Test Examples
- `src/components/site-layout/site-layout.test.jsx` - Testing with mocks and routing
- `src/views/home/home.test.jsx` - View testing pattern

## Common Mistakes to Avoid

1. **Wrong file naming**: Using PascalCase or camelCase for files instead of kebab-case
2. **Missing tests**: Forgetting to create test files
3. **Incomplete test coverage**: Not achieving 100% coverage
4. **Wrong import paths**: Not using relative paths correctly
5. **Missing PropTypes**: Forgetting PropTypes in context providers
6. **Wrong export type**: Using named exports for components instead of default exports
7. **Not following import order**: Mixing import types

## Quick Checklist for New Features

When adding any new feature, ensure:

- [ ] Files use kebab-case naming
- [ ] Folders match file names
- [ ] Component names use PascalCase in code
- [ ] Test file created with `.test.jsx` suffix
- [ ] 100% test coverage achieved
- [ ] All tests pass
- [ ] Imports follow the correct order
- [ ] Default export used for components
- [ ] PropTypes added for context providers
- [ ] Routes added to `src/routes.jsx` (if it's a view)
- [ ] No linting errors (`npm run lint`)

## Understanding the Project Structure

### Entry Point Flow
1. `src/index.jsx` → Renders router wrapped in providers
2. `src/routes.jsx` → Defines all routes
3. Routes render views/components

### Styling Flow
1. `src/main.scss` → Imports Bootstrap and Bootswatch
2. Webpack glob-import-loader → Auto-imports view SCSS files
3. View SCSS files → View-specific styles

### Testing Flow
1. Jest runs all `*.test.jsx` files
2. jsdom provides browser-like environment
3. @testing-library/react provides rendering utilities
4. Coverage is checked against 100% threshold

## Useful Commands

- `npm run build` - Build for production
- `npm run dev` - Start development server
- `npm test` - Run tests
- `npm run lint` - Check linting
- `docker compose up -d --build` - Run in Docker

## When in Doubt

1. **Check existing similar code** - Look for patterns in the codebase
2. **Follow the examples** - Use the example files mentioned above
3. **Maintain consistency** - Match existing code style and patterns
4. **Test everything** - Ensure 100% coverage
5. **Run linting** - Fix any linting errors

## Key Principles

1. **Consistency**: Follow existing patterns exactly
2. **Completeness**: Always include tests with 100% coverage
3. **Simplicity**: Use React patterns, avoid over-engineering
4. **Documentation**: Code should be self-documenting through clear naming

