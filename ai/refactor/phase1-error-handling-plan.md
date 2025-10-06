# Phase 1: Error Handling Foundation - Implementation Plan

## Overview
Implementation plan for Phase 1 of the error handling strategy based on `/Ai/knowledge/error-handling-strategy.md`.

## Phase 1: Foundation Implementation Plan

### **Start Here: Step 1 - Enhanced ErrorStore** ⭐

**What to implement:**
1. Create enhanced ErrorStore with typed error interface
2. Replace current string-based error system with structured AppError objects
3. Add error queue management with auto-dismissal

**File to modify:** `apps/web/src/Stores/error.store.ts`

**Acceptance Criteria:**
- ✅ ErrorStore supports typed AppError interface with all required fields
- ✅ Error queue supports FIFO with priority sorting by severity
- ✅ Auto-dismissal works for errors with timeout configured
- ✅ Store maintains error history (last 10 errors) for debugging
- ✅ Context preservation captures relevant app state
- ✅ Existing AddProductModal integration continues working
- ✅ MobX reactivity preserved for UI updates

---

### **Step 2 - Basic UI Components**

**What to implement:**
1. Toast notification component
2. Inline field error component
3. Error context provider for easy access

**Files to create:**
- `apps/web/src/Shared/ErrorHandling/Toast/ErrorToast.tsx`
- `apps/web/src/Shared/ErrorHandling/InlineError/InlineFieldError.tsx`
- `apps/web/src/Shared/ErrorHandling/ErrorProvider.tsx`

**Acceptance Criteria:**
- ✅ Toast appears in top-right corner with proper stacking
- ✅ Toasts auto-hide after configured duration (default 5s)
- ✅ Toast supports dismiss, retry, and "more info" actions
- ✅ Inline errors show below form fields with red styling
- ✅ Inline errors clear when field becomes valid
- ✅ Components are accessible (ARIA labels, screen reader support)
- ✅ Responsive design works on mobile devices

---

### **Step 3 - React Error Boundary**

**What to implement:**
1. App-level error boundary component
2. Feature-level error boundary for FoodStorage
3. Fallback UI for component crashes

**Files to create:**
- `apps/web/src/Shared/ErrorHandling/ErrorBoundary/AppErrorBoundary.tsx`
- `apps/web/src/Shared/ErrorHandling/ErrorBoundary/FeatureErrorBoundary.tsx`

**File to modify:** `apps/web/src/main.tsx`

**Acceptance Criteria:**
- ✅ App-level boundary catches unhandled React errors
- ✅ Fallback UI shows "Something went wrong" with refresh option
- ✅ Component stack trace captured for debugging
- ✅ Parent components continue functioning when child crashes
- ✅ Error boundary integrates with enhanced ErrorStore
- ✅ User can recover without full page reload

---

### **Step 4 - Form Integration Update**

**What to implement:**
1. Update AddProductModal to use new error system
2. Add inline field error display
3. Integrate with toast notifications for system errors

**Files to modify:**
- `apps/web/src/Features/FoodStorage/ProductsList/AddProductModal/useAddProductForm.ts`
- Create: `apps/web/src/Features/FoodStorage/ProductsList/AddProductModal/components/FieldError/FieldError.tsx`

**Acceptance Criteria:**
- ✅ Form validation errors show as inline field errors
- ✅ System errors (network, crashes) show as toast notifications
- ✅ Form submits clear previous errors before validation
- ✅ Error messages are user-friendly and actionable
- ✅ Multiple field errors can be displayed simultaneously
- ✅ Form reset clears all error states

---

## **Implementation Order & Timeline**

### **Week 1:**
1. **Day 1-2:** Enhanced ErrorStore implementation
2. **Day 3:** Basic UI Components (Toast, Inline errors)
3. **Day 4:** React Error Boundary setup
4. **Day 5:** AddProductModal integration + testing

### **Start Command:**
```bash
# First, let's enhance the ErrorStore
code apps/web/src/stores/error.store.ts
```

## **Current State Analysis**

### Existing Implementation
- **ErrorStore**: Basic MobX store with string array for errors (`apps/web/src/Stores/error.store.ts`)
- **Usage**: Currently only implemented in `AddProductModal` form validation
- **Architecture**: React 19 + MobX + TypeScript + Tailwind CSS
- **Limitations**:
  - No error categorization
  - No UI components for error display
  - No global error boundaries
  - Manual error management

## **Error Interface Design**

```typescript
interface AppError {
  id: string;
  type: 'validation' | 'network' | 'system' | 'user';
  severity: 'low' | 'medium' | 'high' | 'critical';
  code: string;
  message: string;
  details?: string;
  context?: Record<string, unknown>;
  timestamp: Date;
  source: string; // component/store that generated error
  dismissible: boolean;
  autoHide?: number; // ms
  actions?: ErrorAction[];
}

interface ErrorAction {
  label: string;
  handler: () => void;
  variant: 'primary' | 'secondary' | 'danger';
}
```

## **Success Metrics for Phase 1:**
- ✅ All validation errors display inline beneath form fields
- ✅ System errors show as dismissible toast notifications
- ✅ Component crashes are caught and show recovery UI
- ✅ No console errors during normal operation
- ✅ Error handling doesn't impact form submission performance
- ✅ Error messages are consistent across the application

## **Next Steps**
1. Start with Enhanced ErrorStore implementation
2. Create basic UI components
3. Implement error boundaries
4. Update existing form integration
5. Test all error scenarios

---

**Ready to start with Step 1?** Begin with the enhanced ErrorStore as it's the foundation for everything else.