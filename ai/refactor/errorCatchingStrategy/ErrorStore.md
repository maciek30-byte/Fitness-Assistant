Step 1: Enhanced ErrorStore Implementation Plan                                                                     │ │
│ │                                                                                                                     │ │
│ │ Current State Analysis                                                                                              │ │
│ │                                                                                                                     │ │
│ │ - ErrorStore: Simple MobX store with string[] for errors                                                            │ │
│ │ - Usage: Only used in AddProductModal for form validation                                                           │ │
│ │ - Current API: Basic getter/setter for string array                                                                 │ │
│ │ - Integration: Used via errorsStore.errors = [...] pattern                                                          │ │
│ │                                                                                                                     │ │
│ │ Plan: Transform ErrorStore to Typed Error Management System                                                         │ │
│ │                                                                                                                     │ │
│ │ 1. Create Error Type Definitions                                                                                    │ │
│ │                                                                                                                     │ │
│ │ - Define AppError interface with all required fields (id, type, severity, code, message, etc.)                      │ │
│ │ - Define ErrorAction interface for error recovery actions                                                           │ │
│ │ - Create error type unions and severity levels                                                                      │ │
│ │ - Add utility types for error creation                                                                              │ │
│ │                                                                                                                     │ │
│ │ 2. Enhanced ErrorStore Implementation                                                                               │ │
│ │                                                                                                                     │ │
│ │ - Replace string[] with AppError[] as primary storage                                                               │ │
│ │ - Add error queue management with FIFO and priority sorting                                                         │ │
│ │ - Implement auto-dismissal system with configurable timeouts                                                        │ │
│ │ - Add error history tracking (last 10 errors)                                                                       │ │
│ │ - Create context preservation for debugging                                                                         │ │
│ │ - Add utility methods for different error types                                                                     │ │
│ │                                                                                                                     │ │
│ │ 3. Backward Compatibility Layer                                                                                     │ │
│ │                                                                                                                     │ │
│ │ - Maintain existing errors getter to return string array for current AddProductModal                                │ │
│ │ - Add migration path to gradually transition to typed errors                                                        │ │
│ │ - Ensure no breaking changes to existing form integration                                                           │ │
│ │                                                                                                                     │ │
│ │ 4. New API Methods                                                                                                  │ │
│ │                                                                                                                     │ │
│ │ - addError(error: Partial<AppError>) - Add typed error with auto-generation                                         │ │
│ │ - addValidationError(field: string, message: string) - Form field errors                                            │ │
│ │ - addSystemError(message: string, context?) - System/network errors                                                 │ │
│ │ - clearErrors(type?: ErrorType) - Clear specific or all errors                                                      │ │
│ │ - getErrorsByType(type: ErrorType) - Filter errors by type                                                          │ │
│ │                                                                                                                     │ │
│ │ 5. Enhanced Features                                                                                                │ │
│ │                                                                                                                     │ │
│ │ - Auto-generate unique error IDs                                                                                    │ │
│ │ - Automatic timestamp assignment                                                                                    │ │
│ │ - Error deduplication logic                                                                                         │ │
│ │ - Priority sorting (critical → high → medium → low)                                                                 │ │
│ │ - Auto-dismissal timers for non-critical errors                                                                     │ │
│ │                                                                                                                     │ │
│ │ 6. Integration Points                                                                                               │ │
│ │                                                                                                                     │ │
│ │ - Keep current useAddProductForm working without changes                                                            │ │
│ │ - Prepare for future UI components (toast, inline errors)                                                           │ │
│ │ - Add hooks for error boundary integration                                                                          │ │
│ │ - Maintain MobX reactivity for UI updates                                                                           │ │
│ │                                                                                                                     │ │
│ │ Files to Modify                                                                                                     │ │
│ │                                                                                                                     │ │
│ │ 1. apps/web/src/Stores/error.store.ts - Complete rewrite with typed interface                                        │ │
│ │ 2. No other files need immediate changes (backward compatibility maintained)                                        │ │
│ │                                                                                                                     │ │
│ │ Testing Strategy                                                                                                    │ │
│ │                                                                                                                     │ │
│ │ - Ensure AddProductModal form validation continues working                                                          │ │
│ │ - Test error queue management and auto-dismissal                                                                    │ │
│ │ - Verify MobX reactivity and performance                                                                            │ │
│ │ - Test error deduplication and priority sorting                                                                     │ │
│ │                                                                                                                     │ │
│ │ This approach ensures we can implement the enhanced error system without breaking existing functionality, while     │ │
│ │ providing a solid foundation for the remaining Phase 1 steps.