import { makeAutoObservable } from "mobx";

import { SERVERITY_PRIORITY } from "./errorConst";

export class ErrorStore {
  private _errors: AppError[] = [];
  
  constructor() {
    makeAutoObservable(this);
  }
  
  get errors(): string[] {
    return this._errors.map(error => error.message);
  }

  
  get typedErrors(): AppError[] {
    return [...this._errors].sort((a, b) =>
      SERVERITY_PRIORITY[b.severity] - SERVERITY_PRIORITY[a.severity]
    );
  }

  addError(input: CreateErrorInput): string {
    const error = this.createErrorObject(input);

    this._errors.push(error);
    console.error('New AppError added:', error);

    return error.id;
  }
  
  dismissError(id: string): void {
    this._errors = this._errors.filter(error => error.id !== id);
  }

  clearErrors(type?: ErrorType): void {
    if (type) {
      this._errors = this._errors.filter(error => error.type !== type);
    } else {
      this._errors = [];
    }
  }
  
  getErrorsByType(type: ErrorType): AppError[] {
    return this._errors.filter(error => error.type === type);
  }
  
  getErrorById(id: string): AppError | undefined {
    return this._errors.find(error => error.id === id);
  }
  
  private createErrorObject(input: CreateErrorInput): AppError {
    const now = new Date();
    return {
      id: this.generateErrorId(),
      type: input.type || 'system',
      severity: input.severity || 'medium',
      code: input.code || `${input.type || 'system'}.generic`,
      message: input.message,
      context: input.context,
      timestamp: now,
      source: input.source || 'unknown',
      dismissible: input.dismissible ?? true,
    };
  }

  private generateErrorId(): string {
    return `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}