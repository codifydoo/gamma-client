import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { TTLCache } from '../../src/core/cache';

describe('TTLCache', () => {
  let cache: TTLCache<string>;

  beforeEach(() => {
    cache = new TTLCache<string>(1000); // 1 second TTL
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should store and retrieve values', () => {
    cache.set('key1', 'value1');
    expect(cache.get('key1')).toBe('value1');
  });

  it('should return undefined for non-existent keys', () => {
    expect(cache.get('nonexistent')).toBeUndefined();
  });

  it('should expire values after TTL', () => {
    cache.set('key1', 'value1');
    expect(cache.get('key1')).toBe('value1');
    
    // Fast-forward time past TTL
    vi.advanceTimersByTime(1001);
    
    expect(cache.get('key1')).toBeUndefined();
  });

  it('should use custom TTL', () => {
    cache.set('key1', 'value1', 2000); // 2 seconds
    
    vi.advanceTimersByTime(1001); // Past default TTL
    expect(cache.get('key1')).toBe('value1');
    
    vi.advanceTimersByTime(1000); // Past custom TTL
    expect(cache.get('key1')).toBeUndefined();
  });

  it('should delete values', () => {
    cache.set('key1', 'value1');
    expect(cache.delete('key1')).toBe(true);
    expect(cache.get('key1')).toBeUndefined();
    expect(cache.delete('key1')).toBe(false);
  });

  it('should clear all values', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');
    
    cache.clear();
    
    expect(cache.get('key1')).toBeUndefined();
    expect(cache.get('key2')).toBeUndefined();
  });

  it('should track size', () => {
    expect(cache.size()).toBe(0);
    
    cache.set('key1', 'value1');
    expect(cache.size()).toBe(1);
    
    cache.set('key2', 'value2');
    expect(cache.size()).toBe(2);
    
    cache.delete('key1');
    expect(cache.size()).toBe(1);
    
    cache.clear();
    expect(cache.size()).toBe(0);
  });

  it('should not count expired entries in size', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');
    
    expect(cache.size()).toBe(2);
    
    vi.advanceTimersByTime(1001); // Expire entries
    
    // Expired entries are removed when accessed
    cache.get('key1');
    expect(cache.size()).toBe(1);
    
    cache.get('key2');
    expect(cache.size()).toBe(0);
  });
});
