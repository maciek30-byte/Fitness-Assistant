import { useOptimistic, useTransition, useCallback } from 'react';

interface ErrorRecoveryState {
  isRecovering: boolean;
  attempts: number;
  lastError?: Error;
}

export const useOptimisticErrorRecovery = () => {
  const [isPending, startTransition] = useTransition();

  const [errorState, optimisticUpdateError] = useOptimistic<ErrorRecoveryState, 'reset' | 'attempt'>(
    { isRecovering: false, attempts: 0 },
    (state, action) => {
      switch (action) {
        case 'reset':
          return { isRecovering: false, attempts: 0 };
        case 'attempt':
          return {
            ...state,
            isRecovering: true,
            attempts: state.attempts + 1
          };
        default:
          return state;
      }
    }
  );

  const optimisticReset = useCallback((resetFn: () => void) => {
    optimisticUpdateError('attempt');

    startTransition(() => {
      try {
        resetFn();
        optimisticUpdateError('reset');
      } catch (error) {
        console.error('Error during recovery:', error);
        // In case of recovery failure, we'll let the error boundary handle it
      }
    });
  }, [optimisticUpdateError, startTransition]);

  return {
    errorState,
    optimisticReset,
    isPending,
    isRecovering: errorState.isRecovering || isPending,
    shouldShowRetry: errorState.attempts < 3, // Limit retry attempts
  };
};