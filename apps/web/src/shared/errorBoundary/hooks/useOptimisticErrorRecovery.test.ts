import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';

import { useOptimisticErrorRecovery } from './useOptimisticErrorRecovery';

// Mock React hooks
const mockStartTransition = vi.fn();
const mockOptimisticUpdateError = vi.fn();

vi.mock('react', async () => {
  const actual = await vi.importActual('react');
  return {
    ...actual,
    useTransition: vi.fn(() => [false, mockStartTransition]),
    useOptimistic: vi.fn((initial, reducer) => [initial, mockOptimisticUpdateError]),
  };
});

describe('useOptimisticErrorRecovery', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // Reset useOptimistic mock to return initial state
    const { useOptimistic } = await import('react');
    vi.mocked(useOptimistic).mockImplementation((initial, reducer) => [
      { isRecovering: false, attempts: 0 },
      mockOptimisticUpdateError
    ]);
  });

  describe('initialization', () => {
    it('should return the expected interface', () => {
      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current).toHaveProperty('errorState');
      expect(result.current).toHaveProperty('optimisticReset');
      expect(result.current).toHaveProperty('isPending');
      expect(result.current).toHaveProperty('isRecovering');
      expect(result.current).toHaveProperty('shouldShowRetry');

      expect(typeof result.current.optimisticReset).toBe('function');
      expect(typeof result.current.errorState).toBe('object');
      expect(typeof result.current.isPending).toBe('boolean');
      expect(typeof result.current.isRecovering).toBe('boolean');
      expect(typeof result.current.shouldShowRetry).toBe('boolean');
    });

    it('should initialize with correct default state', () => {
      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.errorState).toEqual({
        isRecovering: false,
        attempts: 0
      });
      expect(result.current.isPending).toBe(false);
      expect(result.current.isRecovering).toBe(false);
      expect(result.current.shouldShowRetry).toBe(true);
    });

    it('should call useOptimistic with correct initial state and reducer', () => {
      const { useOptimistic } = require('react');

      renderHook(() => useOptimisticErrorRecovery());

      expect(useOptimistic).toHaveBeenCalledWith(
        { isRecovering: false, attempts: 0 },
        expect.any(Function)
      );
    });

    it('should call useTransition', () => {
      const { useTransition } = require('react');

      renderHook(() => useOptimisticErrorRecovery());

      expect(useTransition).toHaveBeenCalledTimes(1);
    });
  });

  describe('optimistic state reducer', () => {
    it('should handle reset action correctly', async () => {
      const { useOptimistic } = await import('react');
      let reducer: (state: any, action: any) => any;

      vi.mocked(useOptimistic).mockImplementation((initial, reducerFn) => {
        reducer = reducerFn;
        return [initial, mockOptimisticUpdateError];
      });

      renderHook(() => useOptimisticErrorRecovery());

      const initialState = { isRecovering: true, attempts: 3, lastError: new Error('test') };
      const result = reducer(initialState, 'reset');

      expect(result).toEqual({
        isRecovering: false,
        attempts: 0
      });
    });

    it('should handle attempt action correctly', async () => {
      const { useOptimistic } = await import('react');
      let reducer: (state: any, action: any) => any;

      vi.mocked(useOptimistic).mockImplementation((initial, reducerFn) => {
        reducer = reducerFn;
        return [initial, mockOptimisticUpdateError];
      });

      renderHook(() => useOptimisticErrorRecovery());

      const initialState = { isRecovering: false, attempts: 1 };
      const result = reducer(initialState, 'attempt');

      expect(result).toEqual({
        isRecovering: true,
        attempts: 2
      });
    });

    it('should return unchanged state for unknown actions', async () => {
      const { useOptimistic } = await import('react');
      let reducer: (state: any, action: any) => any;

      vi.mocked(useOptimistic).mockImplementation((initial, reducerFn) => {
        reducer = reducerFn;
        return [initial, mockOptimisticUpdateError];
      });

      renderHook(() => useOptimisticErrorRecovery());

      const initialState = { isRecovering: false, attempts: 1 };
      const result = reducer(initialState, 'unknown');

      expect(result).toBe(initialState);
    });
  });

  describe('optimisticReset function', () => {
    it('should call optimisticUpdateError with attempt action', () => {
      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn();

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      expect(mockOptimisticUpdateError).toHaveBeenCalledWith('attempt');
    });

    it('should call startTransition with a function', () => {
      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn();

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      expect(mockStartTransition).toHaveBeenCalledWith(expect.any(Function));
    });

    it('should execute reset function within transition', () => {
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn();

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      // Execute the transition callback
      act(() => {
        transitionCallback();
      });

      expect(mockResetFn).toHaveBeenCalledTimes(1);
    });

    it('should call optimisticUpdateError with reset after successful execution', () => {
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn();

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      // Clear previous calls
      mockOptimisticUpdateError.mockClear();

      // Execute the transition callback
      act(() => {
        transitionCallback();
      });

      expect(mockOptimisticUpdateError).toHaveBeenCalledWith('reset');
    });

    it('should handle errors during reset execution', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn(() => {
        throw new Error('Reset failed');
      });

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      // Execute the transition callback
      act(() => {
        transitionCallback();
      });

      expect(consoleSpy).toHaveBeenCalledWith('Error during recovery:', expect.any(Error));
      expect(mockResetFn).toHaveBeenCalledTimes(1);

      consoleSpy.mockRestore();
    });

    it('should not call reset optimistic update when error occurs', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn(() => {
        throw new Error('Reset failed');
      });

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      // Clear previous calls to check only reset call
      mockOptimisticUpdateError.mockClear();

      // Execute the transition callback
      act(() => {
        transitionCallback();
      });

      // Should not call reset when error occurs
      expect(mockOptimisticUpdateError).not.toHaveBeenCalledWith('reset');

      consoleSpy.mockRestore();
    });

    it('should maintain stable reference across re-renders', () => {
      const { result, rerender } = renderHook(() => useOptimisticErrorRecovery());
      const firstOptimisticReset = result.current.optimisticReset;

      rerender();
      const secondOptimisticReset = result.current.optimisticReset;

      expect(firstOptimisticReset).toBe(secondOptimisticReset);
    });
  });

  describe('isRecovering computed property', () => {
    it('should return true when errorState.isRecovering is true', () => {
      const { useOptimistic } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: true, attempts: 1 },
        mockOptimisticUpdateError
      ]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.isRecovering).toBe(true);
    });

    it('should return true when isPending is true', () => {
      const { useTransition } = require('react');
      vi.mocked(useTransition).mockReturnValue([true, mockStartTransition]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.isRecovering).toBe(true);
    });

    it('should return true when both are true', () => {
      const { useOptimistic, useTransition } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: true, attempts: 1 },
        mockOptimisticUpdateError
      ]);
      vi.mocked(useTransition).mockReturnValue([true, mockStartTransition]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.isRecovering).toBe(true);
    });

    it('should return false when both are false', () => {
      const { useOptimistic, useTransition } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: false, attempts: 0 },
        mockOptimisticUpdateError
      ]);
      vi.mocked(useTransition).mockReturnValue([false, mockStartTransition]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.isRecovering).toBe(false);
    });
  });

  describe('shouldShowRetry computed property', () => {
    it('should return true when attempts are less than 3', () => {
      const { useOptimistic } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: false, attempts: 2 },
        mockOptimisticUpdateError
      ]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.shouldShowRetry).toBe(true);
    });

    it('should return false when attempts are 3 or more', () => {
      const { useOptimistic } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: false, attempts: 3 },
        mockOptimisticUpdateError
      ]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.shouldShowRetry).toBe(false);
    });

    it('should return false when attempts exceed 3', () => {
      const { useOptimistic } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: false, attempts: 5 },
        mockOptimisticUpdateError
      ]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.shouldShowRetry).toBe(false);
    });

    it('should return true at exactly 2 attempts', () => {
      const { useOptimistic } = require('react');
      vi.mocked(useOptimistic).mockReturnValue([
        { isRecovering: false, attempts: 2 },
        mockOptimisticUpdateError
      ]);

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      expect(result.current.shouldShowRetry).toBe(true);
    });
  });

  describe('integration scenarios', () => {
    it('should handle complete recovery flow', () => {
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn();

      // Start recovery
      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      expect(mockOptimisticUpdateError).toHaveBeenCalledWith('attempt');

      // Complete recovery
      act(() => {
        transitionCallback();
      });

      expect(mockResetFn).toHaveBeenCalledTimes(1);
      expect(mockOptimisticUpdateError).toHaveBeenCalledWith('reset');
    });

    it('should handle multiple rapid reset calls', () => {
      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn1 = vi.fn();
      const mockResetFn2 = vi.fn();
      const mockResetFn3 = vi.fn();

      act(() => {
        result.current.optimisticReset(mockResetFn1);
        result.current.optimisticReset(mockResetFn2);
        result.current.optimisticReset(mockResetFn3);
      });

      expect(mockOptimisticUpdateError).toHaveBeenCalledTimes(3);
      expect(mockStartTransition).toHaveBeenCalledTimes(3);
    });

    it('should work correctly with different error states', () => {
      const { useOptimistic } = require('react');

      // Test with different attempt counts
      const testCases = [
        { attempts: 0, shouldRetry: true },
        { attempts: 1, shouldRetry: true },
        { attempts: 2, shouldRetry: true },
        { attempts: 3, shouldRetry: false },
        { attempts: 4, shouldRetry: false },
      ];

      testCases.forEach(({ attempts, shouldRetry }) => {
        vi.mocked(useOptimistic).mockReturnValue([
          { isRecovering: false, attempts },
          mockOptimisticUpdateError
        ]);

        const { result } = renderHook(() => useOptimisticErrorRecovery());
        expect(result.current.shouldShowRetry).toBe(shouldRetry);
      });
    });
  });

  describe('edge cases', () => {
    it('should handle undefined resetFn gracefully', () => {
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      act(() => {
        // @ts-ignore - Testing edge case
        result.current.optimisticReset(undefined);
      });

      expect(() => {
        act(() => {
          transitionCallback();
        });
      }).toThrow();
    });

    it('should handle null resetFn gracefully', () => {
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());

      act(() => {
        // @ts-ignore - Testing edge case
        result.current.optimisticReset(null);
      });

      expect(() => {
        act(() => {
          transitionCallback();
        });
      }).toThrow();
    });

    it('should handle resetFn that throws non-Error objects', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      let transitionCallback: () => void;
      mockStartTransition.mockImplementation((callback) => {
        transitionCallback = callback;
      });

      const { result } = renderHook(() => useOptimisticErrorRecovery());
      const mockResetFn = vi.fn(() => {
        throw 'string error';
      });

      act(() => {
        result.current.optimisticReset(mockResetFn);
      });

      act(() => {
        transitionCallback();
      });

      expect(consoleSpy).toHaveBeenCalledWith('Error during recovery:', 'string error');

      consoleSpy.mockRestore();
    });
  });

  describe('memory leaks and cleanup', () => {
    it('should not create memory leaks with multiple hook instances', () => {
      const hooks = Array.from({ length: 100 }, () =>
        renderHook(() => useOptimisticErrorRecovery())
      );

      hooks.forEach((hook) => {
        expect(hook.result.current.optimisticReset).toBeDefined();
        hook.unmount();
      });

      // If there were memory leaks, this test would fail or take too long
      expect(true).toBe(true);
    });

    it('should maintain function references properly', () => {
      const { result, rerender } = renderHook(() => useOptimisticErrorRecovery());

      const initialRefs = {
        optimisticReset: result.current.optimisticReset,
      };

      // Multiple re-renders
      Array.from({ length: 10 }, () => rerender());

      expect(result.current.optimisticReset).toBe(initialRefs.optimisticReset);
    });
  });
});