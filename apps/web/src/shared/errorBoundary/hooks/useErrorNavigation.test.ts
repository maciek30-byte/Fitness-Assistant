import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useNavigate } from 'react-router';

import { useErrorNavigation } from './useErrorNavigation';

// Mock react-router
vi.mock('react-router', () => ({
  useNavigate: vi.fn(),
}));

describe('useErrorNavigation', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);

    // Reset window.history.length
    Object.defineProperty(window, 'history', {
      value: { length: 1 },
      writable: true,
    });
  });

  describe('initialization', () => {
    it('should return navigation handlers', () => {
      const { result } = renderHook(() => useErrorNavigation());

      expect(result.current).toHaveProperty('handleGoBack');
      expect(result.current).toHaveProperty('handleGoHome');
      expect(typeof result.current.handleGoBack).toBe('function');
      expect(typeof result.current.handleGoHome).toBe('function');
    });

    it('should call useNavigate hook', () => {
      renderHook(() => useErrorNavigation());

      expect(useNavigate).toHaveBeenCalledTimes(1);
    });
  });

  describe('handleGoBack', () => {
    it('should navigate to home when history length is 1', () => {
      window.history = { length: 1 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
      expect(mockNavigate).toHaveBeenCalledTimes(1);
    });

    it('should navigate back when history length is greater than 1', () => {
      window.history = { length: 3 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith(-1);
      expect(mockNavigate).toHaveBeenCalledTimes(1);
    });

    it('should navigate to home when history length is exactly 1', () => {
      window.history = { length: 1 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
      expect(mockNavigate).not.toHaveBeenCalledWith(-1);
    });

    it('should use the same function reference on re-renders', () => {
      const { result, rerender } = renderHook(() => useErrorNavigation());
      const firstHandleGoBack = result.current.handleGoBack;

      rerender();
      const secondHandleGoBack = result.current.handleGoBack;

      expect(firstHandleGoBack).toBe(secondHandleGoBack);
    });
  });

  describe('handleGoHome', () => {
    it('should navigate to home route', () => {
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoHome();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
      expect(mockNavigate).toHaveBeenCalledTimes(1);
    });

    it('should always navigate to home regardless of history length', () => {
      window.history = { length: 10 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoHome();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
      expect(mockNavigate).not.toHaveBeenCalledWith(-1);
    });

    it('should use the same function reference on re-renders', () => {
      const { result, rerender } = renderHook(() => useErrorNavigation());
      const firstHandleGoHome = result.current.handleGoHome;

      rerender();
      const secondHandleGoHome = result.current.handleGoHome;

      expect(firstHandleGoHome).toBe(secondHandleGoHome);
    });
  });

  describe('memoization behavior', () => {
    it('should return stable references when navigate function does not change', () => {
      const { result, rerender } = renderHook(() => useErrorNavigation());

      const firstHandlers = result.current;

      rerender();

      const secondHandlers = result.current;

      expect(firstHandlers.handleGoBack).toBe(secondHandlers.handleGoBack);
      expect(firstHandlers.handleGoHome).toBe(secondHandlers.handleGoHome);
    });

    it('should update references when navigate function changes', () => {
      const { result, rerender } = renderHook(() => useErrorNavigation());

      const firstHandlers = result.current;

      // Change the mock navigate function
      const newMockNavigate = vi.fn();
      vi.mocked(useNavigate).mockReturnValue(newMockNavigate);

      rerender();

      const secondHandlers = result.current;

      expect(firstHandlers.handleGoBack).not.toBe(secondHandlers.handleGoBack);
      expect(firstHandlers.handleGoHome).not.toBe(secondHandlers.handleGoHome);
    });
  });

  describe('integration scenarios', () => {
    it('should handle multiple rapid calls correctly', () => {
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoHome();
        result.current.handleGoBack();
        result.current.handleGoHome();
      });

      expect(mockNavigate).toHaveBeenCalledTimes(3);
      expect(mockNavigate).toHaveBeenNthCalledWith(1, '/');
      expect(mockNavigate).toHaveBeenNthCalledWith(2, '/'); // history.length is 1
      expect(mockNavigate).toHaveBeenNthCalledWith(3, '/');
    });

    it('should work correctly with different history lengths', () => {
      const { result } = renderHook(() => useErrorNavigation());

      // Test with history length > 1
      window.history = { length: 5 } as History;
      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith(-1);

      // Reset and test with history length = 1
      mockNavigate.mockClear();
      window.history = { length: 1 } as History;

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('should maintain functionality after multiple re-renders', () => {
      const { result, rerender } = renderHook(() => useErrorNavigation());

      // Multiple re-renders
      rerender();
      rerender();
      rerender();

      act(() => {
        result.current.handleGoHome();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
      expect(mockNavigate).toHaveBeenCalledTimes(1);
    });
  });

  describe('edge cases', () => {
    it('should handle window.history being undefined', () => {
      // Mock window.history to be undefined
      const originalHistory = window.history;
      Object.defineProperty(window, 'history', {
        value: undefined,
        writable: true,
        configurable: true,
      });

      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      // Should default to home navigation when history is undefined
      expect(mockNavigate).toHaveBeenCalledWith('/');

      // Restore window.history
      Object.defineProperty(window, 'history', {
        value: originalHistory,
        writable: true,
        configurable: true,
      });
    });

    it('should handle history.length being 0', () => {
      window.history = { length: 0 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('should handle negative history.length', () => {
      window.history = { length: -1 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('should handle very large history.length', () => {
      window.history = { length: 999999 } as History;
      const { result } = renderHook(() => useErrorNavigation());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigate).toHaveBeenCalledWith(-1);
    });
  });

  describe('error handling', () => {
    it('should handle navigate function throwing an error', () => {
      mockNavigate.mockImplementation(() => {
        throw new Error('Navigation failed');
      });

      const { result } = renderHook(() => useErrorNavigation());

      expect(() => {
        act(() => {
          result.current.handleGoHome();
        });
      }).toThrow('Navigation failed');
    });

    it('should handle navigate being undefined', () => {
      // @ts-ignore
      vi.mocked(useNavigate).mockReturnValue(undefined);

      expect(() => {
        renderHook(() => useErrorNavigation());
      }).not.toThrow();
    });
  });
});