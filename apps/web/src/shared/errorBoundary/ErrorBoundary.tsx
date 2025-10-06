import { Component, ReactNode, memo } from 'react';

import { RootStore } from '../../stores/config/RootStore';
import { ErrorFallback } from './components/ErrorFallback';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (error: Error, resetError: () => void) => ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  rootStore?: RootStore;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log error to ErrorStore if available
    if (this.props.rootStore?.errorsStore) {
      this.props.rootStore.errorsStore.addError({
        message: error.message,
        type: 'system',
        severity: 'critical',
        code: 'REACT_ERROR_BOUNDARY',
        source: errorInfo.componentStack?.split('\n')[1]?.trim() || 'unknown',
        context: {
          componentStack: errorInfo.componentStack,
          errorStack: error.stack,
        },
        dismissible: false,
      });
    }

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Log to console in development
    if (import.meta.env.DEV) {
      console.error('Error Boundary Caught:', error, errorInfo);
    }
  }

  resetError = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback(this.state.error, this.resetError);
      }

      // Default fallback UI
      return <ErrorFallback error={this.state.error} resetError={this.resetError} />;
    }

    return this.props.children;
  }
}

// Enhanced error boundary wrapper for better performance
export const EnhancedErrorBoundary = memo((props: ErrorBoundaryProps) => {
  return <ErrorBoundary {...props} />;
});

EnhancedErrorBoundary.displayName = 'EnhancedErrorBoundary';

