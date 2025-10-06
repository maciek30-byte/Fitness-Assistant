# `AddProductModal` Refactor Strategy

**Date:** September 30, 2025
**Author:** Gemini

## 1. Overview

The `AddProductModal` component is responsible for adding new food items to the user's storage. Currently, it's implemented as a single large component with manual state management and validation. This document outlines a strategy to refactor it for better maintainability, readability, and robustness.

The goal is to modernize the form handling by leveraging industry-standard libraries and improving the component architecture.

## 2. Problems with the Current Implementation

*   **Complex State Management:** The `AddProductModal` component uses multiple `useState` hooks to manage form data, grammage, and errors. This becomes cumbersome as the form grows.
*   **Manual Validation:** The `validateForm` function is written manually. This is error-prone and hard to maintain. Adding new validation rules requires changing the logic imperatively.
*   **Prop Drilling:** State and state-updating functions (`formData`, `errors`, `onInputChange`, etc.) are passed down through multiple layers of components (`AddProductModal` -> `BasicInformation` / `MacroInformation`).
*   **Lack of Reusable Form Components:** Input fields are duplicated across `BasicInformation` and `MacroInformation`, leading to code duplication.

## 3. Proposed Refactoring Strategy

### 3.1. Introduce `react-hook-form` and `zod`

We will introduce `react-hook-form` for form state management and `zod` for schema-based validation.

*   **`react-hook-form`** will handle form state, submission, and validation lifecycle, reducing boilerplate code.
*   **`zod`** will allow us to define a validation schema for our form data, making validation declarative and more reliable. We'll use `@hookform/resolvers` to connect `zod` with `react-hook-form`.

### 3.2. Create `useAddProductForm` Custom Hook

To encapsulate the form logic, we will create a custom hook `useAddProductForm`. This hook will be responsible for:
*   Defining the `zod` validation schema.
*   Initializing `react-hook-form` with the schema and default values.
*   Handling the form submission logic, including calling the `foodStorageStore.addItem`.
*   Returning the necessary methods and state from `react-hook-form` to be used in the components.

### 3.3. Create Reusable `FormField` and `SelectField` Components

We will create generic `FormField` and `SelectField` components to reduce duplication. These components will wrap the input/select elements and handle displaying labels and validation errors. They will be designed to work seamlessly with `react-hook-form`.

### 3.4. Refactor `AddProductModal` and its Sub-components

*   **`AddProductModal.tsx`:** Will be simplified to mostly a presentational component. It will use the `useAddProductForm` hook to get form handling logic and pass down the necessary props to its children.
*   **`BasicInformation.tsx` and `MacroInformation.tsx`:** Will be refactored to use the new `FormField` and `SelectField` components. They will receive `register` and `formState` from `react-hook-form` to connect the inputs.
*   **`ActionButtons.tsx` and `ModalHeader.tsx`:** Will remain largely unchanged as they are simple presentational components.

## 4. Step-by-step Implementation Plan

1.  **Install dependencies:**
    ```bash
    npm install react-hook-form zod @hookform/resolvers/zod
    ```
2.  **Create the `zod` schema:** Define a schema for the product item in a new file, e.g., `src/FoodStorage/ProductsList/AddProductModal/addProductSchema.ts`.
3.  **Create the `useAddProductForm` hook:** Create `src/FoodStorage/ProductsList/AddProductModal/useAddProductForm.ts`.
4.  **Create `FormField` and `SelectField` components:** Create these components in a shared location, e.g., `src/Shared/Form`.
5.  **Refactor `BasicInformation.tsx` and `MacroInformation.tsx`:** Replace direct input usage with the new `FormField` and `SelectField` components.
6.  **Refactor `AddProductModal.tsx`:** Remove local state management for the form and use the `useAddProductForm` hook.

## 5. Expected Benefits

*   **Improved Readability & Maintainability:** Logic is better organized and easier to follow.
*   **Simplified State Management:** `react-hook-form` handles the complexity of form state.
*   **Robust Validation:** `zod` provides a declarative and powerful way to define validation rules.
*   **Better Separation of Concerns:** The form logic is separated from the presentation.
*   **Reduced Code Duplication:** Reusable form components lead to a smaller and cleaner codebase.
