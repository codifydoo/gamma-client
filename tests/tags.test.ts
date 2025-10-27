import { beforeEach, describe, expect, it } from 'vitest';
import { TagsClient } from '../src/clients/tags';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('TagsClient', () => {
  let tagsClient: TagsClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    tagsClient = new TagsClient(mockAxios);
  });

  describe('list', () => {
    it('should return list of tags', async () => {
      const mockResponse = [
        {
          id: '1',
          label: 'Politics',
          slug: 'politics',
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

      const result = await tagsClient.list();

      expect(result).toEqual(mockResponse);
      expect(mockAxios.get).toHaveBeenCalledWith('/tags', { params: {} });
    });

    it('should handle query parameters', async () => {
      const params = { limit: 5, offset: 10 };
      const mockResponse = [];

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await tagsClient.list(params);

      expect(mockAxios.get).toHaveBeenCalledWith('/tags', {
        params: { limit: '5', offset: '10' },
      });
    });
  });

  describe('getById', () => {
    it('should return tag by ID', async () => {
      const mockResponse = {
        id: '1',
        label: 'Politics',
        slug: 'politics',
        forceShow: false,
        publishedAt: '2024-01-01T00:00:00Z',
        createdBy: 1,
        updatedBy: 1,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        forceHide: false,
        isCarousel: false,
      };

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      const result = await tagsClient.getById('1');

      expect(result).toEqual(mockResponse);
      expect(mockAxios.get).toHaveBeenCalledWith('/tags/1');
    });
  });

  describe('getBySlug', () => {
    it('should return tag by slug', async () => {
      const mockResponse = {
        id: '1',
        label: 'Politics',
        slug: 'politics',
        forceShow: false,
        publishedAt: '2024-01-01T00:00:00Z',
        createdBy: 1,
        updatedBy: 1,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        forceHide: false,
        isCarousel: false,
      };

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      const result = await tagsClient.getBySlug('politics');

      expect(result).toEqual(mockResponse);
      expect(mockAxios.get).toHaveBeenCalledWith('/tags/slug/politics');
    });
  });

  describe('getRelationshipsById', () => {
    it('should return tag relationships', async () => {
      const mockResponse = [
        {
          id: '1',
          tagID: 1,
          relatedTagID: 2,
          rank: 1,
          related_tag: {
            id: '2',
            label: 'Elections',
            slug: 'elections',
            forceShow: false,
            publishedAt: '2024-01-01T00:00:00Z',
            createdBy: 1,
            updatedBy: 1,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
            forceHide: false,
            isCarousel: false,
          },
        },
      ];

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      const result = await tagsClient.getRelationshipsById('1');

      expect(result).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ id: '1', tagID: 1, relatedTagID: 2, rank: 1 }),
        ])
      );
      expect(mockAxios.get).toHaveBeenCalledWith('/tags/1/relationships', { params: { id: '1' } });
    });
  });

  describe('getRelatedToId', () => {
    it('should return related tags', async () => {
      const mockResponse = [
        {
          id: '2',
          label: 'Elections',
          slug: 'elections',
          forceShow: false,
          publishedAt: '2024-01-01T00:00:00Z',
          createdBy: 1,
          updatedBy: 1,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
          forceHide: false,
          isCarousel: false,
        },
      ];

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      const result = await tagsClient.getRelatedToId('1');

      expect(result).toEqual(mockResponse);
      expect(mockAxios.get).toHaveBeenCalledWith(
        '/tags/1/related',
        expect.objectContaining({
          params: expect.objectContaining({ id: '1' }),
        })
      );
    });
  });
});
