import { beforeEach, describe, expect, it } from 'vitest';
import { EventsClient } from '../src/clients/events';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('EventsClient', () => {
  let eventsClient: EventsClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    eventsClient = new EventsClient(mockAxios);
  });

  describe('list', () => {
    it('should return list of events', async () => {
      const mockResponse = { data: [] };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await eventsClient.list();
      expect(result).toEqual(mockResponse);
    });

    it('should handle query parameters', async () => {
      const params = { limit: 5, active: true };
      const mockResponse = { data: [] };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      await eventsClient.list(params);
      expect(mockAxios.get).toHaveBeenCalledWith('/events', {
        params: expect.objectContaining({ limit: '5' }),
      });
    });
  });

  describe('getById', () => {
    it('should return event by ID', async () => {
      const mockResponse = {
        id: '1',
        title: 'Test Event',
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
        published_at: null,
        createdBy: null,
        updatedBy: null,
        createdAt: null,
        updatedAt: null,
        commentsEnabled: null,
        commentCount: null,
        chats: [],
      };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await eventsClient.getById('1');
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getTags', () => {
    it('should return event tags', async () => {
      const mockResponse = [
        {
          id: '1',
          label: 'Politics',
          slug: null,
          forceShow: null,
          publishedAt: null,
          createdBy: null,
          updatedBy: null,
          createdAt: null,
          updatedAt: null,
          forceHide: null,
          isCarousel: null,
        },
      ];
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await eventsClient.getTags('1');
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getBySlug', () => {
    it('should return event by slug', async () => {
      const mockResponse = {
        id: '1',
        slug: 'test-event',
        title: null,
        ticker: null,
        subtitle: null,
        description: null,
        resolutionSource: null,
        startDate: null,
        creationDate: null,
        endDate: null,
        image: null,
        icon: null,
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
        published_at: null,
        createdBy: null,
        updatedBy: null,
        createdAt: null,
        updatedAt: null,
        commentsEnabled: null,
        commentCount: null,
        chats: [],
      };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await eventsClient.getBySlug('test-event');
      expect(result.slug).toBe('test-event');
    });
  });
});
