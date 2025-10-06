import { useCallback } from 'react';
import { RootStore } from '../../../stores/config/RootStore';

export const useErrorStore = (rootStore?: RootStore) => {
  const logError = useCallback(
    (error: Error, errorInfo: React.ErrorInfo) => {
      // Log error to ErrorStore if available
      if (rootStore?.errorsStore) {
        rootStore.errorsStore.addError({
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

      // Log to console in development
      if (import.meta.env.DEV) {
        console.error('Error Boundary Caught:', error, errorInfo);
      }
    },
    [rootStore]
  );

  return { logError };
};