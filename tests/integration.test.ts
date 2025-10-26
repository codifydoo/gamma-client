import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GammaClient } from '../src/GammaClient';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('GammaClient Integration', () => {
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    // Mock the createAxios module
    vi.doMock('../src/http/axios', () => ({
      createAxios: () => mockAxios,
    }));
  });

  it('should initialize all client namespaces', () => {
    const client = new GammaClient({
      baseURL: 'https://test-api.polymarket.com',
    });

    expect(client.health).toBeDefined();
    expect(client.sports).toBeDefined();
    expect(client.tags).toBeDefined();
    expect(client.events).toBeDefined();
    expect(client.markets).toBeDefined();
    expect(client.series).toBeDefined();
    expect(client.comments).toBeDefined();
    expect(client.search).toBeDefined();
  });

  it('should configure rate limiting', () => {
    const client = new GammaClient({
      baseURL: 'https://test-api.polymarket.com',
      rateLimit: {
        burst: 10,
        ratePerSec: 5,
      },
    });

    expect(client).toBeDefined();
    expect(client.health).toBeDefined();
  });
});
