# React Component Library

Three React components built with TypeScript, Storybook, and Vite. Nothing fancy—just a clean Input, Toast notifications, and a SidebarMenu that actually work.

## Components

### Input

A text input that handles passwords, numbers, emails. You can add a clear button (✕) and toggle password visibility with an eye icon. Comes with TypeScript types and proper ARIA labels.

### Toast

Notification boxes that appear in the bottom right corner. Pick from success, error, warning, or info. They fade out automatically or stick around if you want. You can close them manually too.

### SidebarMenu

A navigation sidebar that slides in from the right. Supports nested menus if you need them. Click outside to close it.

## Getting Started

You need Node.js 16+. Install with:

```bash
npm install --legacy-peer-deps
```

Then start Storybook to see all the components in action:

```bash
npm run storybook
```

This opens a dev environment at `http://localhost:6006` where you can play with every story for each component.

## What You Get

- React 18 + TypeScript (strict mode)
- 3 components ready to use
- 20 Storybook stories showing all the different ways to use them
- CSS Modules for styling
- ESLint and Prettier already configured
- No weird external dependencies—just what you need

## Commands

```bash
npm run dev              # Development server
npm run build            # Build for production
npm run preview          # Preview the production build
npm run storybook        # Start Storybook (port 6006)
npm run build-storybook  # Build static Storybook site
npm run lint             # Run ESLint
npm run format           # Format with Prettier
```

## Using the Components

### Input

```typescript
import { Input } from './components';

<Input
  type="password"
  label="Password"
  placeholder="Enter password"
  clearable={true}
/>
```

### Toast

```typescript
import { Toast } from './components';

<Toast
  message="Success!"
  type="success"
  duration={5000}
  showClose={true}
  onClose={() => console.log('Closed')}
/>
```

### SidebarMenu

```typescript
import { SidebarMenu } from './components';
import type { MenuItem } from './components';

const items: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: '🏠',
    onClick: () => navigate('/'),
  },
];

<SidebarMenu
  items={items}
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
/>
```

All components are TypeScript-first, so you get autocomplete and type checking right in your editor.

## Screenshots

![1](__screenshots__/1-input.png)

![2](__screenshots__/2-input-clear.png)

![3](__screenshots__/3-toast.png)

![4](__screenshots__/4-toast-all.png)

![5](__screenshots__/5-sidebar.png)

![6](__screenshots__/6-sidebar-nested.png)