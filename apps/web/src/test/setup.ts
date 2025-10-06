import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock console methods to avoid cluttering test output
global.console = {
  ...console,
  error: vi.fn(),
  warn: vi.fn(),
};

