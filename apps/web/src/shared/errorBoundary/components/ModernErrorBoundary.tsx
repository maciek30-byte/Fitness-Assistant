import { memo, Suspense, ReactNode, useCallback, useMemo } from 'react';
import { ErrorBoundary } from '../ErrorBoundary';
import { ErrorFallback } from './ErrorFallback';
import { RootStore } from '../../../stores/config/RootStore';

interface ModernErrorBoundaryProps {
  children: ReactNode;
  fallback?: (error: Error, resetError: () => void) => ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  rootStore?: RootStore;
  suspenseFallback?: ReactNode;
}

// Loading component for Suspense fallback
const LoadingFallback = memo(() => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-pulse text-gray-500">Loading...</div>
  </div>
));

LoadingFallback.displayName = 'LoadingFallback';

// Modern error boundary with React 19 features
export const ModernErrorBoundary = memo(({
  children,
  fallback,
  onError,
  rootStore,
  suspenseFallback = <LoadingFallback />
}: ModernErrorBoundaryProps) => {
  // Memoize error handler to prevent unnecessary re-renders
  const memoizedOnError = useCallback((error: Error, errorInfo: React.ErrorInfo) => {
    onError?.(error, errorInfo);
  }, [onError]);

  // Memoize fallback to prevent unnecessary re-renders
  const memoizedFallback = useMemo(() => {
    if (fallback) return fallback;
    return (error: Error, resetError: () => void) => (
      <ErrorFallback error={error} resetError={resetError} />
    );
  }, [fallback]);

  return (
    <ErrorBoundary
      fallback={memoizedFallback}
      onError={memoizedOnError}
      rootStore={rootStore}
    >
      <Suspense fallback={suspenseFallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
});

ModernErrorBoundary.displayName = 'ModernErrorBoundary';