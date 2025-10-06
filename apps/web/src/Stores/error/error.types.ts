interface AppError {
  id: string;
  type: 'validation' | 'network' | 'system' | 'user';
  severity: 'low' | 'medium' | 'high' | 'critical';
  code: string;
  message: string;
  context?: Record<string, unknown>;
  timestamp: Date;
  source: string;
  dismissible: boolean;
}

type ErrorType = AppError['type'];
type ErrorSeverity = AppError['severity'];

type CreateErrorInput = {
  message: string;
  type?: ErrorType;
  severity?: ErrorSeverity;
  code?: string;
  source?: string;
  context?: Record<string, unknown>;
  dismissible?: boolean;
};
