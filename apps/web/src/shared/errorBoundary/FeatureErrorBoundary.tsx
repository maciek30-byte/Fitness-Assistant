import { Component, ReactNode } from 'react';

interface FeatureErrorBoundaryProps {
  children: ReactNode;
  featureName: string;
}

interface FeatureErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class FeatureErrorBoundary extends Component<FeatureErrorBoundaryProps, FeatureErrorBoundaryState> {
  constructor(props: FeatureErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): FeatureErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error(`Feature Error (${this.props.featureName}):`, error, errorInfo);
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
      return (
        <div className="p-6 bg-red-50 rounded-2xl border-2 border-red-200">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={ 2 }
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-red-900 mb-1">
                { this.props.featureName } Error
              </h3>
              <p className="text-sm text-red-700 mb-3">
                This feature encountered an error. Other parts of the app should still work.
              </p>
              
              { import.meta.env.DEV && (
                <p className="text-xs text-red-600 font-mono mb-3 bg-red-100 p-2 rounded">
                  { this.state.error.message }
                </p>
              ) }
              
              <button
                onClick={ this.resetError }
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium"
                aria-label={ `Retry ${this.props.featureName}` }
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

