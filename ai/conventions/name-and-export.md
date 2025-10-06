# React 19 - Export & Naming Conventions Guide

## Table of Contents
1. [Export Conventions](#export-conventions)
2. [Naming Conventions](#naming-conventions)
3. [Project Structure](#project-structure)
4. [Common Errors](#common-errors)

---

## Export Conventions

### The Modern Approach (React 19)

**Use Named Exports by default** - recommended by the React team for React 19.

#### ✅ Named Export (Recommended)

```javascript
// Component.tsx
export const Button = () => {
  return <button>Click me</button>;
};

export const Card = ({ title, children }) => {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  );
};

// Import
import { Button, Card } from './Component';
```

#### ✅ Default Export (Only for Pages)

Use **only when required** by frameworks (Next.js, Remix).

```javascript
// app/page.tsx (Next.js)
const HomePage = () => {
  return <div>Home Page</div>;
};

export default HomePage;

// Import
import HomePage from './page';
```

### Export Decision Tree

| Type | Export Style | Example |
|------|-------------|---------|
| **Components** | Named | `export const Button = () => {}` |
| **Hooks** | Named | `export const useAuth = () => {}` |
| **Utils** | Named | `export const formatDate = () => {}` |
| **Constants** | Named | `export const API_URL = '...'` |
| **Pages** (Next.js) | Default | `export default function Page() {}` |

### Why Named Exports?

- ✅ Better with React Server Components
- ✅ Explicit and clear
- ✅ Better IDE autocomplete
- ✅ Safer refactoring
- ✅ Tree-shaking friendly

---

## Naming Conventions

### File Naming Rules

#### React Components → **PascalCase**
```
✅ CORRECT
Button.tsx
UserCard.tsx
NavigationBar.tsx
ProductList.tsx

❌ WRONG
button.tsx
userCard.tsx
navigation-bar.tsx
```

#### Hooks → **camelCase with "use" prefix**
```
✅ CORRECT
useAuth.ts
useLocalStorage.ts
useFetchData.ts

❌ WRONG
UseAuth.ts
auth.ts
use-auth.ts
```

#### Utils/Helpers → **camelCase**
```
✅ CORRECT
api.ts
formatDate.ts
helpers.ts
apiClient.ts

❌ WRONG
Api.ts
FormatDate.ts
api-client.ts
```

#### Constants → **UPPER_SNAKE_CASE**
```
✅ CORRECT
API_ENDPOINTS.ts
CONFIG.ts

// Inside file:
export const MAX_RETRIES = 3;
export const API_URL = 'https://api.example.com';

❌ WRONG
apiEndpoints.ts
config.ts
```

#### Entry Points & Config → **lowercase**
```
✅ CORRECT
main.tsx
index.tsx
vite.config.ts
tsconfig.json

❌ WRONG
Main.tsx
Index.tsx
```

### Folder Naming Rules

**All folders → lowercase** (Recommended 2025 Standard)

```
✅ RECOMMENDED
src/
  components/
  utils/
  hooks/
  store/
  types/
  constants/

❌ NOT RECOMMENDED
src/
  Components/
  Utils/
  Hooks/
```

### File Suffixes

Only use suffixes for specific file types:

```
✅ COMMON SUFFIXES
Button.test.tsx         ← Tests
Button.spec.tsx         ← Tests
User.types.ts           ← Type definitions
Button.module.css       ← CSS Modules
Button.stories.tsx      ← Storybook

❌ AVOID
Button.component.tsx
api.utils.ts
user.store.ts
```

---

## Project Structure

### Recommended Structure (React 19 - 2025)

```
my-react-app/
├── src/
│   ├── components/              ← lowercase folder
│   │   ├── Button.tsx          ← PascalCase (component)
│   │   ├── Button.test.tsx
│   │   ├── UserCard.tsx
│   │   └── NavBar.tsx
│   │
│   ├── hooks/                   ← lowercase folder
│   │   ├── useAuth.ts          ← camelCase with "use"
│   │   └── useFetchData.ts
│   │
│   ├── utils/                   ← lowercase folder
│   │   ├── api.ts              ← camelCase
│   │   ├── formatDate.ts
│   │   └── helpers.ts
│   │
│   ├── store/                   ← lowercase folder
│   │   ├── userStore.ts        ← camelCase
│   │   └── cartStore.ts
│   │
│   ├── types/                   ← lowercase folder
│   │   ├── User.types.ts       ← .types suffix OK
│   │   └── ProductService.types.ts
│   │
│   ├── constants/               ← lowercase folder
│   │   └── API_ENDPOINTS.ts    ← UPPER_SNAKE_CASE
│   │
│   ├── App.tsx                  ← PascalCase (component)
│   └── main.tsx                 ← lowercase (entry point)
│
├── public/
├── package.json
└── vite.config.ts               ← lowercase (config)
```

### Alternative: Component Folders

When components have multiple related files:

```
src/
  components/
    button/                      ← lowercase folder
      Button.tsx                ← PascalCase file
      Button.test.tsx
      Button.module.css
      index.ts                  ← re-export
    
    user-card/                   ← kebab-case also OK
      UserCard.tsx
      UserCard.test.tsx
      index.ts
```

---

## Common Errors

### Error 1: Wrong Import/Export Match

```javascript
❌ WRONG
// File has: export const Button = () => {}
import Button from './Button';  // Error!

✅ CORRECT
import { Button } from './Button';
```

### Error 2: Wrong Import/Export Match (Default)

```javascript
❌ WRONG
// File has: export default Button
import { Button } from './Button';  // Error!

✅ CORRECT
import Button from './Button';
```

### Error 3: Component Name Doesn't Match File

```javascript
❌ WRONG
// File: Button.tsx
export const MyButton = () => {};  // Confusing!

✅ CORRECT
// File: Button.tsx
export const Button = () => {};
```

### Error 4: Wrong File Naming

```javascript
❌ WRONG
button.tsx          // Should be PascalCase
UseAuth.ts          // Should be camelCase
API_ENDPOINTS.tsx   // Should be .ts not .tsx

✅ CORRECT
Button.tsx
useAuth.ts
API_ENDPOINTS.ts
```

---

## Quick Reference Cheat Sheet

| Item | Convention | Example |
|------|-----------|---------|
| **Component File** | PascalCase | `Button.tsx` |
| **Component Export** | Named | `export const Button = () => {}` |
| **Hook File** | camelCase | `useAuth.ts` |
| **Hook Export** | Named | `export const useAuth = () => {}` |
| **Util File** | camelCase | `api.ts` |
| **Util Export** | Named | `export const fetchData = () => {}` |
| **Constant File** | UPPER_SNAKE_CASE | `API_ENDPOINTS.ts` |
| **Constant Export** | Named | `export const API_URL = '...'` |
| **Page (Next.js)** | PascalCase | `page.tsx` |
| **Page Export** | Default | `export default HomePage` |
| **All Folders** | lowercase | `components/`, `utils/` |
| **Entry Point** | lowercase | `main.tsx` |

---

## Best Practices Summary

### DO ✅

- Use **named exports** for everything except framework pages
- Name component files in **PascalCase**
- Name folders in **lowercase**
- Use **camelCase** for hooks (with "use" prefix)
- Use **camelCase** for utils
- Be **consistent** throughout your project
- Match file names with component names

### DON'T ❌

- Don't use default exports (except for framework pages)
- Don't use lowercase for component files
- Don't use PascalCase for folders
- Don't add unnecessary suffixes (`.component`, `.utils`)
- Don't mix naming conventions
- Don't use anonymous exports: `export default () => {}`

---

## Migration Tips

### From Default to Named Exports

```javascript
// Before (Old style)
export default function Button() {
  return <button>Click</button>;
}

// After (React 19 style)
export const Button = () => {
  return <button>Click</button>;
};
```

### Update Imports

```javascript
// Before
import Button from './Button';

// After
import { Button } from './Button';
```

---

**Last Updated:** October 2025 - React 19 Standards