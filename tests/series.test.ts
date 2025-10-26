import { describe, it, expect, beforeEach } from 'vitest';
import { SeriesClient } from '../src/clients/series';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('SeriesClient', () => {
  let seriesClient: SeriesClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    seriesClient = new SeriesClient(mockAxios);
  });

  describe('list', () => {
    it('should return list of series', async () => {
      const mockResponse = { data: [] };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await seriesClient.list();
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getById', () => {
    it('should call the correct endpoint', async () => {
      mockAxios.get.mockResolvedValue(createMockAxiosResponse({ data: [] }));
      await seriesClient.list();
      expect(mockAxios.get).toHaveBeenCalledWith('/series', { params: {} });
    });
  });
});
