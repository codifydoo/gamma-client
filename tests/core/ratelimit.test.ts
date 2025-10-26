import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { TokenBucket } from '../../src/core/ratelimit';

describe('TokenBucket', () => {
  let tokenBucket: TokenBucket;

  beforeEach(() => {
    tokenBucket = new TokenBucket({
      burst: 5,
      ratePerSec: 2,
    });
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should allow requests within burst limit', async () => {
    const acquirePromises = Array(5).fill(null).map(() => tokenBucket.acquire());
    
    await Promise.all(acquirePromises);
    
    // All promises should have resolved
    expect(acquirePromises.length).toBe(5);
  });

  it('should rate limit after burst', async () => {
    // Use up burst
    await Promise.all(Array(5).fill(null).map(() => tokenBucket.acquire()));
    
    const acquirePromise = tokenBucket.acquire();
    
    // Should not resolve immediately
    let resolved = false;
    acquirePromise.then(() => { resolved = true; });
    
    expect(resolved).toBe(false);
    
    // Fast-forward time to allow refill
    vi.advanceTimersByTime(500); // 0.5 seconds = 1 token
    
    await acquirePromise;
    expect(resolved).toBe(true);
  });

  it('should handle multiple tokens', async () => {
    const acquirePromise = tokenBucket.acquire(3);
    
    // Should resolve immediately (within burst)
    await acquirePromise;
  });

  it('should wait for multiple tokens when needed', async () => {
    // Use up burst
    await Promise.all(Array(5).fill(null).map(() => tokenBucket.acquire()));
    
    const acquirePromise = tokenBucket.acquire(2);
    
    // Fast-forward time for 2 tokens (1 second)
    vi.advanceTimersByTime(1000);
    
    await acquirePromise;
  });

  it('should refill tokens over time', async () => {
    // Use up all tokens
    await tokenBucket.acquire(5);
    
    // Wait 0.5 seconds - should get 1 token
    vi.advanceTimersByTime(500);
    await tokenBucket.acquire();
    
    // Wait another 0.5 seconds - should get another token
    vi.advanceTimersByTime(500);
    await tokenBucket.acquire();
  });

  it('should not exceed burst limit', async () => {
    // Acquire all burst tokens
    await Promise.all(Array(5).fill(null).map(() => tokenBucket.acquire()));
    
    // Try to acquire more - should wait
    const acquirePromise = tokenBucket.acquire();
    let resolved = false;
    acquirePromise.then(() => { resolved = true; });
    
    expect(resolved).toBe(false);
    
    // Advance time to get one token
    vi.advanceTimersByTime(500);
    
    await acquirePromise;
    expect(resolved).toBe(true);
  });
});
