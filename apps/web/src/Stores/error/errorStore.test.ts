import { describe, it, expect, beforeEach, vi } from "vitest";
import { ErrorStore } from "./error.store";

describe("ErrorStore", () => {
  let errorStore: ErrorStore;

  beforeEach(() => {
    errorStore = new ErrorStore();
    vi.clearAllMocks();
  });

  describe("initialization", () => {
    it("should initialize with empty errors array", () => {
      expect(errorStore.errors).toEqual([]);
      expect(errorStore.typedErrors).toEqual([]);
    });
  });

  describe("addError", () => {
    it("should add an error with minimal input", () => {
      const id = errorStore.addError({
        message: "Test error message",
      });

      expect(id).toMatch(/^error_\d+_[a-z0-9]+$/);
      expect(errorStore.errors).toHaveLength(1);
      expect(errorStore.errors[0]).toBe("Test error message");
    });

    it("should add an error with full input", () => {
      const id = errorStore.addError({
        message: "Test error",
        type: "validation",
        severity: "high",
        code: "VALIDATION_001",
        source: "test-component",
        context: { field: "email" },
        dismissible: false,
      });

      const error = errorStore.getErrorById(id);
      expect(error).toBeDefined();
      expect(error?.message).toBe("Test error");
      expect(error?.type).toBe("validation");
      expect(error?.severity).toBe("high");
      expect(error?.code).toBe("VALIDATION_001");
      expect(error?.source).toBe("test-component");
      expect(error?.context).toEqual({ field: "email" });
      expect(error?.dismissible).toBe(false);
      expect(error?.timestamp).toBeInstanceOf(Date);
    });

    it("should use default values when not provided", () => {
      const id = errorStore.addError({
        message: "Default test",
      });

      const error = errorStore.getErrorById(id);
      expect(error?.type).toBe("system");
      expect(error?.severity).toBe("medium");
      expect(error?.code).toBe("system.generic");
      expect(error?.source).toBe("unknown");
      expect(error?.dismissible).toBe(true);
    });

    it("should generate unique error IDs", () => {
      const id1 = errorStore.addError({ message: "error 1" });
      const id2 = errorStore.addError({ message: "error 2" });
      const id3 = errorStore.addError({ message: "error 3" });

      expect(id1).not.toBe(id2);
      expect(id2).not.toBe(id3);
      expect(id1).not.toBe(id3);
    });

    it("should log error to console", () => {
      const consoleErrorSpy = vi.spyOn(console, "error");
      
      errorStore.addError({
        message: "Test error",
      });

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "New AppError added:",
        expect.objectContaining({
          message: "Test error",
        })
      );
    });

    it("should add multiple errors", () => {
      errorStore.addError({ message: "error 1" });
      errorStore.addError({ message: "error 2" });
      errorStore.addError({ message: "error 3" });

      expect(errorStore.errors).toHaveLength(3);
      expect(errorStore.errors).toEqual(["error 1", "error 2", "error 3"]);
    });
  });

  describe("dismissError", () => {
    it("should remove error by id", () => {
      const id1 = errorStore.addError({ message: "error 1" });
      const id2 = errorStore.addError({ message: "error 2" });

      errorStore.dismissError(id1);

      expect(errorStore.errors).toHaveLength(1);
      expect(errorStore.errors[0]).toBe("error 2");
      expect(errorStore.getErrorById(id1)).toBeUndefined();
      expect(errorStore.getErrorById(id2)).toBeDefined();
    });

    it("should not affect other errors when dismissing one", () => {
      const id1 = errorStore.addError({ message: "error 1" });
      const id2 = errorStore.addError({ message: "error 2" });
      const id3 = errorStore.addError({ message: "error 3" });

      errorStore.dismissError(id2);

      expect(errorStore.errors).toHaveLength(2);
      expect(errorStore.errors).toEqual(["error 1", "error 3"]);
    });

    it("should handle dismissing non-existent error", () => {
      errorStore.addError({ message: "error 1" });

      expect(() => errorStore.dismissError("non-existent-id")).not.toThrow();
      expect(errorStore.errors).toHaveLength(1);
    });

    it("should handle dismissing from empty store", () => {
      expect(() => errorStore.dismissError("any-id")).not.toThrow();
      expect(errorStore.errors).toHaveLength(0);
    });
  });

  describe("clearErrors", () => {
    beforeEach(() => {
      errorStore.addError({ message: "Validation 1", type: "validation" });
      errorStore.addError({ message: "Network 1", type: "network" });
      errorStore.addError({ message: "Validation 2", type: "validation" });
      errorStore.addError({ message: "System 1", type: "system" });
    });

    it("should clear all errors when no type is specified", () => {
      errorStore.clearErrors();

      expect(errorStore.errors).toHaveLength(0);
      expect(errorStore.typedErrors).toHaveLength(0);
    });

    it("should clear only errors of specified type", () => {
      errorStore.clearErrors("validation");

      expect(errorStore.errors).toHaveLength(2);
      expect(errorStore.errors).toEqual(["Network 1", "System 1"]);
    });

    it("should not affect other errors when clearing specific type", () => {
      errorStore.clearErrors("network");

      expect(errorStore.errors).toHaveLength(3);
      expect(errorStore.errors).toContain("Validation 1");
      expect(errorStore.errors).toContain("Validation 2");
      expect(errorStore.errors).toContain("System 1");
    });

    it("should handle clearing type that doesn't exist", () => {
      errorStore.clearErrors("user");

      expect(errorStore.errors).toHaveLength(4);
    });
  });

  describe("getErrorsByType", () => {
    beforeEach(() => {
      errorStore.addError({ message: "Validation 1", type: "validation" });
      errorStore.addError({ message: "Network 1", type: "network" });
      errorStore.addError({ message: "Validation 2", type: "validation" });
      errorStore.addError({ message: "System 1", type: "system" });
    });

    it("should return errors of specified type", () => {
      const validationErrors = errorStore.getErrorsByType("validation");

      expect(validationErrors).toHaveLength(2);
      expect(validationErrors[0].message).toBe("Validation 1");
      expect(validationErrors[1].message).toBe("Validation 2");
    });

    it("should return empty array for type with no errors", () => {
      const userErrors = errorStore.getErrorsByType("user");

      expect(userErrors).toHaveLength(0);
    });

    it("should not modify the original errors array", () => {
      const validationErrors = errorStore.getErrorsByType("validation");
      validationErrors.pop();

      expect(errorStore.getErrorsByType("validation")).toHaveLength(2);
    });
  });

  describe("getErrorById", () => {
    it("should return error with matching id", () => {
      const id = errorStore.addError({
        message: "Test error",
        type: "validation",
      });

      const error = errorStore.getErrorById(id);

      expect(error).toBeDefined();
      expect(error?.id).toBe(id);
      expect(error?.message).toBe("Test error");
      expect(error?.type).toBe("validation");
    });

    it("should return undefined for non-existent id", () => {
      errorStore.addError({ message: "Test error" });

      const error = errorStore.getErrorById("non-existent-id");

      expect(error).toBeUndefined();
    });

    it("should return undefined when store is empty", () => {
      const error = errorStore.getErrorById("any-id");

      expect(error).toBeUndefined();
    });
  });

  describe("errors getter", () => {
    it("should return array of error messages", () => {
      errorStore.addError({ message: "error 1" });
      errorStore.addError({ message: "error 2" });
      errorStore.addError({ message: "error 3" });

      expect(errorStore.errors).toEqual(["error 1", "error 2", "error 3"]);
    });

    it("should return empty array when no errors", () => {
      expect(errorStore.errors).toEqual([]);
    });

    it("should return only messages, not full error objects", () => {
      errorStore.addError({
        message: "Test error",
        type: "validation",
        severity: "high",
      });

      expect(errorStore.errors).toEqual(["Test error"]);
      expect(typeof errorStore.errors[0]).toBe("string");
    });
  });

  describe("typedErrors getter", () => {
    it("should return full error objects sorted by severity", () => {
      errorStore.addError({ message: "Low error", severity: "low" });
      errorStore.addError({ message: "Critical error", severity: "critical" });
      errorStore.addError({ message: "Medium error", severity: "medium" });
      errorStore.addError({ message: "High error", severity: "high" });

      const typedErrors = errorStore.typedErrors;

      expect(typedErrors).toHaveLength(4);
      expect(typedErrors[0].severity).toBe("critical");
      expect(typedErrors[1].severity).toBe("high");
      expect(typedErrors[2].severity).toBe("medium");
      expect(typedErrors[3].severity).toBe("low");
    });

    it("should return new array copy (not reference)", () => {
      errorStore.addError({ message: "Test error" });

      const errors1 = errorStore.typedErrors;
      const errors2 = errorStore.typedErrors;

      expect(errors1).not.toBe(errors2);
      expect(errors1).toEqual(errors2);
    });

    it("should maintain stable sort for same severity", () => {
      errorStore.addError({ message: "Medium 1", severity: "medium" });
      errorStore.addError({ message: "Medium 2", severity: "medium" });
      errorStore.addError({ message: "Medium 3", severity: "medium" });

      const typedErrors = errorStore.typedErrors;

      expect(typedErrors[0].message).toBe("Medium 1");
      expect(typedErrors[1].message).toBe("Medium 2");
      expect(typedErrors[2].message).toBe("Medium 3");
    });

    it("should return empty array when no errors", () => {
      expect(errorStore.typedErrors).toEqual([]);
    });

    it("should sort mixed severities correctly", () => {
      errorStore.addError({ message: "error 1", severity: "medium" });
      errorStore.addError({ message: "error 2", severity: "critical" });
      errorStore.addError({ message: "error 3", severity: "low" });
      errorStore.addError({ message: "error 4", severity: "high" });
      errorStore.addError({ message: "error 5", severity: "medium" });
      errorStore.addError({ message: "error 6", severity: "critical" });

      const typedErrors = errorStore.typedErrors;
      const severities = typedErrors.map((e) => e.severity);

      expect(severities).toEqual([
        "critical",
        "critical",
        "high",
        "medium",
        "medium",
        "low",
      ]);
    });
  });

  describe("integration scenarios", () => {
    it("should handle complex workflow", () => {
      // Add multiple errors
      const id1 = errorStore.addError({
        message: "Validation failed",
        type: "validation",
        severity: "high",
      });
      const id2 = errorStore.addError({
        message: "Network timeout",
        type: "network",
        severity: "critical",
      });
      const id3 = errorStore.addError({
        message: "Invalid input",
        type: "validation",
        severity: "medium",
      });

      // Verify initial state
      expect(errorStore.errors).toHaveLength(3);
      expect(errorStore.typedErrors[0].severity).toBe("critical");

      // Dismiss one error
      errorStore.dismissError(id1);
      expect(errorStore.errors).toHaveLength(2);

      // Clear validation errors
      errorStore.clearErrors("validation");
      expect(errorStore.errors).toHaveLength(1);
      expect(errorStore.errors[0]).toBe("Network timeout");

      // Add and retrieve by id
      const id4 = errorStore.addError({ message: "New error" });
      const error = errorStore.getErrorById(id4);
      expect(error?.message).toBe("New error");

      // Clear all
      errorStore.clearErrors();
      expect(errorStore.errors).toHaveLength(0);
    });

    it("should handle rapid additions and removals", () => {
      const ids: string[] = [];

      // Add 10 errors
      for (let i = 0; i < 10; i++) {
        ids.push(errorStore.addError({ message: `Error ${i}` }));
      }

      expect(errorStore.errors).toHaveLength(10);

      // Remove even-indexed errors
      ids.forEach((id, index) => {
        if (index % 2 === 0) {
          errorStore.dismissError(id);
        }
      });

      expect(errorStore.errors).toHaveLength(5);

      // Verify remaining errors
      const remainingErrors = errorStore.typedErrors;
      expect(remainingErrors.map((e) => e.message)).toEqual([
        "error 1",
        "error 3",
        "error 5",
        "error 7",
        "error 9",
      ]);
    });

    it("should handle all error types and severities", () => {
      const types: Array<"validation" | "network" | "system" | "user"> = [
        "validation",
        "network",
        "system",
        "user",
      ];
      const severities: Array<"low" | "medium" | "high" | "critical"> = [
        "low",
        "medium",
        "high",
        "critical",
      ];

      types.forEach((type) => {
        severities.forEach((severity) => {
          errorStore.addError({
            message: `${type}-${severity}`,
            type,
            severity,
          });
        });
      });

      expect(errorStore.errors).toHaveLength(16);

      types.forEach((type) => {
        const typeErrors = errorStore.getErrorsByType(type);
        expect(typeErrors).toHaveLength(4);
      });

      const typedErrors = errorStore.typedErrors;
      expect(typedErrors[0].severity).toBe("critical");
      expect(typedErrors[15].severity).toBe("low");
    });
  });

  describe("edge cases", () => {
    it("should handle empty string message", () => {
      const id = errorStore.addError({ message: "" });
      const error = errorStore.getErrorById(id);

      expect(error?.message).toBe("");
      expect(errorStore.errors[0]).toBe("");
    });

    it("should handle very long message", () => {
      const longMessage = "A".repeat(10000);
      const id = errorStore.addError({ message: longMessage });
      const error = errorStore.getErrorById(id);

      expect(error?.message).toBe(longMessage);
    });

    it("should handle special characters in message", () => {
      const specialMessage = "error: <script>alert('xss')</script> 💥 \n\t";
      const id = errorStore.addError({ message: specialMessage });
      const error = errorStore.getErrorById(id);

      expect(error?.message).toBe(specialMessage);
    });

    it("should handle complex context objects", () => {
      const context = {
        user: { id: 123, name: "Test User" },
        metadata: { timestamp: new Date(), nested: { value: 42 } },
        array: [1, 2, 3],
      };

      const id = errorStore.addError({
        message: "Test",
        context,
      });

      const error = errorStore.getErrorById(id);
      expect(error?.context).toEqual(context);
    });

    it("should handle dismissible: false", () => {
      const id = errorStore.addError({
        message: "Critical system error",
        dismissible: false,
      });

      const error = errorStore.getErrorById(id);
      expect(error?.dismissible).toBe(false);
    });

    it("should handle custom error codes", () => {
      const id = errorStore.addError({
        message: "Custom error",
        code: "CUSTOM_ERROR_001",
      });

      const error = errorStore.getErrorById(id);
      expect(error?.code).toBe("CUSTOM_ERROR_001");
    });
  });
});

