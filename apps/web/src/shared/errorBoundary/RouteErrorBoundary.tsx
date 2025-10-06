import { useRouteError, isRouteErrorResponse } from 'react-router';
import { memo, useMemo } from 'react';

import { Modal } from "../ui/modal/Modal";

import { useErrorNavigation } from './hooks/useErrorNavigation';
import { RouteError } from './components/RouteError';
import { GenericError } from './components/GenericError';

export const RouteErrorBoundary = memo(() => {
  const error = useRouteError();
  const { handleGoBack, handleGoHome } = useErrorNavigation();

  const errorContent = useMemo(() => {
    if (isRouteErrorResponse(error)) {
      return (
        <RouteError
          error={ error }
          onGoBack={ handleGoBack }
          onGoHome={ handleGoHome }
        />
      );
    }

    return (
      <GenericError
        error={ error as Error }
        onGoBack={ handleGoBack }
        onGoHome={ handleGoHome }
      />
    );
  }, [error, handleGoBack, handleGoHome]);

  return (
    <Modal isOpen={ true }>
      { errorContent }
    </Modal>
  );
});

RouteErrorBoundary.displayName = 'RouteErrorBoundary';
