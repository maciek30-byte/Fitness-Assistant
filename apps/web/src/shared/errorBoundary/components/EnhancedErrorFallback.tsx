import { memo, useId, useCallback } from 'react';
import { useErrorNavigation } from '../hooks/useErrorNavigation';
import { useOptimisticErrorRecovery } from '../hooks/useOptimisticErrorRecovery';

interface EnhancedErrorFallbackProps {
  error: Error;
  resetError: () => void;
}

export const EnhancedErrorFallback = memo(({ error, resetError }: EnhancedErrorFallbackProps) => {
  const { handleGoHome } = useErrorNavigation();
  const errorId = useId();
  const { optimisticReset, isRecovering, shouldShowRetry } = useOptimisticErrorRecovery();

  const handleOptimisticReset = useCallback(() => {
    optimisticReset(resetError);
  }, [optimisticReset, resetError]);

  const handleReload = useCallback(() => {
    window.location.href = '/';
  }, []);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4"
      role="alert"
      aria-live="assertive"
      aria-labelledby={`error-title-${errorId}`}
    >
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full">
        <div className="text-center">
          {/* Error Icon with recovery state */}
          <div className={`mx-auto w-16 h-16 ${isRecovering ? 'bg-yellow-100' : 'bg-red-100'} rounded-full flex items-center justify-center mb-4 transition-colors duration-300`}>
            {isRecovering ? (
              <div className="w-8 h-8 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg
                className="w-8 h-8 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            )}
          </div>

          <h1 id={`error-title-${errorId}`} className="text-2xl font-bold text-gray-900 mb-2">
            {isRecovering ? 'Attempting Recovery...' : 'Oops! Something went wrong'}
          </h1>

          <p className="text-gray-600 mb-6">
            {isRecovering
              ? 'Please wait while we try to recover from the error.'
              : 'We\'re sorry for the inconvenience. The application encountered an unexpected error.'
            }
          </p>

          {import.meta.env.DEV && !isRecovering && (
            <div className="mb-6 p-4 bg-red-50 rounded-lg text-left">
              <p className="text-sm font-semibold text-red-800 mb-2">Error Details (Development Only):</p>
              <p className="text-xs text-red-700 font-mono break-all">{error.message}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {shouldShowRetry && (
              <button
                onClick={handleOptimisticReset}
                disabled={isRecovering}
                className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Try again"
              >
                {isRecovering ? 'Recovering...' : 'Try Again'}
              </button>
            )}

            <button
              onClick={handleReload}
              disabled={isRecovering}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Return to home page"
            >
              Return to Home
            </button>
          </div>

          {!shouldShowRetry && !isRecovering && (
            <p className="mt-4 text-sm text-gray-500">
              Multiple recovery attempts failed. Please refresh the page or contact support.
            </p>
          )}
        </div>
      </div>
    </div>
  );
});

EnhancedErrorFallback.displayName = 'EnhancedErrorFallback';