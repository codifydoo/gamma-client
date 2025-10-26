import { describe, it, expect, beforeEach } from 'vitest';
import { SearchClient } from '../src/clients/search';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('SearchClient', () => {
  let searchClient: SearchClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    searchClient = new SearchClient(mockAxios);
  });

  describe('query', () => {
    it('should call search endpoint with query', async () => {
      const mockResponse = { data: [], pagination: { count: 0, offset: 0, limit: 10, hasMore: false, totalResults: 0 }, query: 'bitcoin' };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      await searchClient.query({ q: 'bitcoin' });
      expect(mockAxios.get).toHaveBeenCalledWith('/search', expect.objectContaining({
        params: expect.objectContaining({ q: 'bitcoin' }),
      }));
    });
  });
});
