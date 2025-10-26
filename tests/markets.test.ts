import { beforeEach, describe, expect, it } from 'vitest';
import { MarketsClient } from '../src/clients/markets';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('MarketsClient', () => {
  let marketsClient: MarketsClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    marketsClient = new MarketsClient(mockAxios);
  });

  describe('list', () => {
    it('should call markets endpoint', async () => {
      const mockResponse = { data: [], total: 0, limit: 10, offset: 0, hasMore: false };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await marketsClient.list();

      expect(mockAxios.get).toHaveBeenCalledWith('/markets', { params: {} });
    });
  });

  describe('getById', () => {
    it('should call market by ID endpoint', async () => {
      const mockResponse = {
        id: '1',
        title: 'Test Market',
        ticker: null,
        slug: null,
        subtitle: null,
        description: null,
        resolutionSource: null,
        startDate: null,
        creationDate: null,
        endDate: null,
        image: null,
        icon: null,
        headerImage: null,
        active: null,
        closed: null,
        archived: null,
        new: null,
        featured: null,
        restricted: null,
        liquidity: null,
        volume: null,
        openInterest: null,
        sortBy: null,
        category: null,
        subcategory: null,
        isTemplate: null,
        templateVariables: null,
        publishedAt: null,
        createdBy: null,
        updatedBy: null,
        createdAt: null,
        updatedAt: null,
        commentsEnabled: null,
        imageOptimized: null,
        iconOptimized: null,
        headerImageOptimized: null,
        tags: [],
        commentCount: null,
        chats: [],
        outcomes: null,
        outcomePrices: null,
        clobTokenIds: null,
      };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await marketsClient.getById('1');

      expect(mockAxios.get).toHaveBeenCalledWith('/markets/1');
    });
  });
});
