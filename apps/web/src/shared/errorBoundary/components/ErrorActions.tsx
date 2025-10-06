import { memo } from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { ActionButton } from '../../ui/actionButton/ActionButton';

interface ErrorActionProps {
  onGoBack: () => void;
  onGoHome: () => void;
}

export const ErrorActions = memo(({ onGoBack, onGoHome }: ErrorActionProps) => (
  <div className="flex gap-4 mt-6 justify-center">
    <ActionButton
      variant="secondary"
      Icon={ArrowLeft}
      label="Go Back"
      onClick={onGoBack}
    />
    <ActionButton
      variant="primary"
      Icon={Home}
      label="Go Home"
      onClick={onGoHome}
    />
  </div>
));

ErrorActions.displayName = 'ErrorActions';