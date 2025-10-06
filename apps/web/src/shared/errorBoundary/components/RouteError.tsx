import { memo, useId } from "react";

import { ErrorActions } from "./ErrorActions";

interface RouteErrorProps {
  error: {
    status: number;
    statusText: string;
    data?: string;
  };
  onGoBack: () => void;
  onGoHome: () => void;
}

export const RouteError = memo(({ error, onGoBack, onGoHome }: RouteErrorProps) => {
  const errorId = useId();

  return (
    <div className="p-6 text-center" role="alert" aria-labelledby={ `error-title-${errorId}` }>
      <h1 id={ `error-title-${errorId}` } className="text-2xl font-bold mb-4 text-red-600">
        { error.status } - { error.statusText }
      </h1>
      { error.data && <p className="text-gray-600 mb-4">{ error.data }</p> }
      <ErrorActions onGoBack={ onGoBack } onGoHome={ onGoHome } />
    </div>
  );
});

RouteError.displayName = "RouteError";
