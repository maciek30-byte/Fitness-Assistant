import { memo, useId } from 'react';
import { ErrorActions } from './ErrorActions';

interface GenericErrorProps {
  error: Error;
  onGoBack: () => void;
  onGoHome: () => void;
}

export const GenericError = memo(({ error, onGoBack, onGoHome }: GenericErrorProps) => {
  const errorId = useId();

  return (
    <div className="p-6 text-center" role="alert" aria-labelledby={ `error-title-${errorId}` }>
      <h1 id={ `error-title-${errorId}` } className="text-2xl font-bold mb-4 text-red-600">
        Something went wrong
      </h1>
      <p className="text-gray-600 mb-4">
        { error.message || 'An unexpected error occurred' }
      </p>
      { process.env.NODE_ENV === 'development' && error.stack && (
        <details className="mt-4 text-left">
          <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
            Error Details (Development)
          </summary>
          <pre className="mt-2 p-4 bg-gray-100 rounded text-xs overflow-auto">
            { error.stack }
          </pre>
        </details>
      ) }
      <ErrorActions onGoBack={ onGoBack } onGoHome={ onGoHome } />
    </div>
  );
});

GenericError.displayName = 'GenericError';