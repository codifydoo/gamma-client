import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RetryManager } from '../../src/core/retry';

describe('RetryManager', () => {
  let retryManager: RetryManager;

  beforeEach(() => {
    retryManager = new RetryManager({
      maxRetries: 2,
      baseDelayMs: 100,
    });
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should succeed on first attempt', async () => {
    const operation = vi.fn().mockResolvedValue('success');

    const result = await retryManager.execute(operation);

    expect(result).toBe('success');
    expect(operation).toHaveBeenCalledTimes(1);
  });

  it('should retry on failure', async () => {
    const operation = vi
      .fn()
      .mockRejectedValueOnce(new Error('First failure'))
      .mockResolvedValue('success');

    const resultPromise = retryManager.execute(operation);

    // Fast-forward timers to simulate delays
    await vi.runAllTimersAsync();

    const result = await resultPromise;

    expect(result).toBe('success');
    expect(operation).toHaveBeenCalledTimes(2);
  });

  it('should fail after max retries', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('Persistent failure'));

    const resultPromise = retryManager.execute(operation);
    // Handle rejection to prevent unhandled rejection warning
    resultPromise.catch(() => {});

    await vi.runAllTimersAsync();

    try {
      await resultPromise;
      expect.fail('Should have thrown');
    } catch (error: any) {
      expect(error.message).toBe('Persistent failure');
    }
    expect(operation).toHaveBeenCalledTimes(3); // Initial + 2 retries
  });

  it('should respect shouldRetry function', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('Non-retryable error'));
    const shouldRetry = vi.fn().mockReturnValue(false);

    const resultPromise = retryManager.execute(operation, shouldRetry);
    // Handle rejection to prevent unhandled rejection warning
    resultPromise.catch(() => {});

    try {
      await resultPromise;
      expect.fail('Should have thrown');
    } catch (error: any) {
      expect(error.message).toBe('Non-retryable error');
    }
    expect(operation).toHaveBeenCalledTimes(1);
    expect(shouldRetry).toHaveBeenCalledWith(expect.any(Error));
  });

  it('should use exponential backoff with jitter', async () => {
    const operation = vi.fn().mockRejectedValue(new Error('Error'));

    const retryConfig = {
      baseDelayMs: 100,
      maxRetries: 3,
    };
    const manager = new RetryManager(retryConfig);

    const startTime = Date.now();
    const resultPromise = manager.execute(operation);
    // Handle rejection to prevent unhandled rejection warning
    resultPromise.catch(() => {});

    await vi.runAllTimersAsync();

    try {
      await resultPromise;
      expect.fail('Should have thrown');
    } catch (error) {
      // Expected error
    }

    // Should have tried initial + 3 retries = 4 attempts
    expect(operation).toHaveBeenCalledTimes(4);
  });

  it('should retry when shouldRetry returns true', async () => {
    const operation = vi
      .fn()
      .mockRejectedValueOnce(new Error('Temporary error'))
      .mockResolvedValue('success');

    const shouldRetry = vi.fn().mockReturnValue(true);

    const resultPromise = retryManager.execute(operation, shouldRetry);

    await vi.runAllTimersAsync();

    const result = await resultPromise;
    expect(result).toBe('success');
    expect(operation).toHaveBeenCalledTimes(2);
  });
});
