import { beforeEach, describe, expect, it } from 'vitest';
import { HealthClient } from '../src/clients/health';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('HealthClient', () => {
  let healthClient: HealthClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    healthClient = new HealthClient(mockAxios);
  });

  describe('check', () => {
    it('should call health endpoint', async () => {
      const mockResponse = { data: 'healthy' };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await healthClient.check();

      expect(mockAxios.get).toHaveBeenCalledWith('/health');
    });

    it('should handle API errors', async () => {
      const error = new Error('Network error');
      mockAxios.get.mockRejectedValue(error);

      await expect(healthClient.check()).rejects.toThrow('Health check failed: Network error');
    });
  });
});
