# Error Boundary Components

Comprehensive error handling components for the Fitness Assistant app, providing graceful error recovery at different levels of the application.

## Components

### 1. ErrorBoundary (App-Level)
Main error boundary for catching unhandled React errors throughout the application.

**Features:**
- Catches all React component errors
- Integrates with ErrorStore for error logging
- Provides user-friendly fallback UI
- Custom fallback rendering support
- Error recovery mechanism
- Development mode error details
- Full accessibility support

**Usage:**

```tsx
import { ErrorBoundary } from '@/shared/errorBoundary';
import { RootStore } from '@/stores/config/RootStore';

const rootStore = new RootStore();

// Basic usage
<ErrorBoundary>
  <App />
</ErrorBoundary>

// With ErrorStore integration
<ErrorBoundary rootStore={rootStore}>
  <App />
</ErrorBoundary>

// With custom error handler
<ErrorBoundary 
  onError={(error, errorInfo) => {
    // Custom error logging
    console.log('Error occurred:', error);
  }}
>
  <App />
</ErrorBoundary>

// With custom fallback UI
<ErrorBoundary 
  fallback={(error, resetError) => (
    <div>
      <h1>Custom Error UI</h1>
      <p>{error.message}</p>
      <button onClick={resetError}>Retry</button>
    </div>
  )}
>
  <App />
</ErrorBoundary>
```

### 2. RouteErrorBoundary (Route-Level)
Error boundary for React Router errors, including 404s and route loading errors.

**Features:**
- Handles route-specific errors (404, 500, etc.)
- Different UI for different error types
- Navigation controls (Go Back, Go Home)
- Responsive error display
- Accessibility compliant

**Usage:**

```tsx
import { createBrowserRouter } from 'react-router';
import { RouteErrorBoundary } from '@/shared/errorBoundary';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      // ... routes
    ],
  },
]);
```

### 3. FeatureErrorBoundary (Feature-Level)
Lightweight error boundary for isolating feature-level errors without affecting the entire app.

**Features:**
- Isolated error handling for specific features
- Compact inline error UI
- Other app features remain functional
- Named feature identification
- Quick retry mechanism

**Usage:**

```tsx
import { FeatureErrorBoundary } from '@/shared/errorBoundary';

// Wrap individual features
<FeatureErrorBoundary featureName="Food Storage">
  <FoodStorageFeature />
</FeatureErrorBoundary>

// In a page component
export const FoodStoragePage = () => {
  return (
    <div>
      <h1>Food Storage</h1>
      <FeatureErrorBoundary featureName="ProductService List">
        <ProductList />
      </FeatureErrorBoundary>
      <FeatureErrorBoundary featureName="Macro Summary">
        <MacroSummary />
      </FeatureErrorBoundary>
    </div>
  );
};
```

## Error Handling Strategy

### 1. **App-Level Errors**
- Use `ErrorBoundary` at the root level
- Catches all unhandled errors
- Provides full-page error UI
- Logs to ErrorStore
- Allows app restart

### 2. **Route Errors**
- Use `RouteErrorBoundary` in router config
- Handles navigation errors
- Shows 404 pages
- Provides navigation options

### 3. **Feature Errors**
- Use `FeatureErrorBoundary` for isolated features
- Prevents feature errors from breaking the app
- Shows inline error messages
- Allows feature retry without page reload

## Architecture Integration

### ErrorStore Integration
The error boundaries automatically integrate with the ErrorStore when provided:

```tsx
// main.tsx
import { ErrorBoundary } from './shared/errorBoundary';
import { StoreProvider } from './app/storeProvider';

<ErrorBoundary rootStore={rootStore}>
  <StoreProvider>
    <App />
  </StoreProvider>
</ErrorBoundary>
```

### Component Hierarchy
```
<ErrorBoundary>                    ← Catches all errors
  <RouterProvider>
    <RouteErrorBoundary />          ← Catches route errors
      <Layout>
        <FeatureErrorBoundary>      ← Catches feature errors
          <Feature />
        </FeatureErrorBoundary>
      </Layout>
  </RouterProvider>
</ErrorBoundary>
```

## Testing

All error boundaries are fully tested. See `ErrorBoundary.test.tsx` for examples.

```bash
# Run error boundary tests
pnpm test ErrorBoundary.test.tsx

# Run with coverage
pnpm test:coverage
```

## Accessibility

All error boundaries follow WCAG 2.1 AA standards:
- ✅ `role="alert"` for error announcements
- ✅ `aria-live="assertive"` for screen readers
- ✅ `aria-label` on all interactive elements
- ✅ Keyboard navigation support
- ✅ Sufficient color contrast (4.5:1)

## Development vs Production

### Development Mode
- Shows detailed error messages
- Displays error stack traces
- Logs to console
- Shows component stack

### Production Mode
- Shows user-friendly messages only
- Hides technical details
- Logs to ErrorStore
- No console output

## Best Practices

1. **Always wrap the root app** with ErrorBoundary
2. **Add errorElement** to all route configurations
3. **Wrap complex features** with FeatureErrorBoundary
4. **Provide custom fallbacks** for critical features
5. **Test error scenarios** in your components
6. **Monitor errors** through ErrorStore
7. **Use meaningful feature names** for better debugging

## Examples

### Critical Feature with Custom Fallback
```tsx
<ErrorBoundary
  fallback={(error, resetError) => (
    <CriticalFeatureErrorUI 
      error={error} 
      onRetry={resetError}
      onContactSupport={() => {/* ... */}}
    />
  )}
>
  <PaymentFeature />
</ErrorBoundary>
```

### Multiple Feature Boundaries
```tsx
<div className="dashboard">
  <FeatureErrorBoundary featureName="User Profile">
    <UserProfile />
  </FeatureErrorBoundary>
  
  <FeatureErrorBoundary featureName="Activity Feed">
    <ActivityFeed />
  </FeatureErrorBoundary>
  
  <FeatureErrorBoundary featureName="Recommendations">
    <Recommendations />
  </FeatureErrorBoundary>
</div>
```

## Migration Guide

If you have existing error handling:

1. **Remove try-catch blocks** from render methods
2. **Replace manual error states** with error boundaries
3. **Centralize error logging** through ErrorStore integration
4. **Add boundaries at appropriate levels** (app, route, feature)
5. **Test error scenarios** to ensure proper error recovery

## Related Documentation

- [Error Handling Strategy](../../../Ai/knowledge/error-handling-strategy.md)
- [ErrorStore Documentation](../../stores/error/README.md)
- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)

