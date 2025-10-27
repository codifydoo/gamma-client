import { beforeEach, describe, expect, it } from 'vitest';
import { CommentsClient } from '../src/clients/comments';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('CommentsClient', () => {
  let commentsClient: CommentsClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    commentsClient = new CommentsClient(mockAxios);
  });

  describe('list', () => {
    it('should return list of comments', async () => {
      const mockResponse = { 
        data: [],
        total: 0,
        limit: 10,
        offset: 0,
      };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await commentsClient.list();
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getById', () => {
    it('should call comment by ID endpoint', async () => {
      const mockResponse = {
        id: '1',
        body: 'Test comment',
        parentEntityType: null,
        parentEntityID: null,
        parentCommentID: null,
        userAddress: null,
        replyAddress: null,
        createdAt: null,
        updatedAt: null,
        profile: {
          name: null,
          pseudonym: null,
          displayUsernamePublic: null,
          bio: null,
          isMod: null,
          isCreator: null,
          proxyWallet: null,
          baseAddress: null,
          profileImage: null,
          profileImageOptimized: {
            id: '1',
            url: 'https://example.com/image.jpg',
            width: 100,
            height: 100,
            format: 'jpg',
            quality: 80,
          },
          positions: [],
        },
        reactions: [],
        reportCount: 0,
        reactionCount: 0,
      };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await commentsClient.getById('1');

      expect(mockAxios.get).toHaveBeenCalledWith('/comments/1');
    });
  });

  describe('getByUserAddress', () => {
    it('should return comments by user address', async () => {
      const mockResponse = { 
        data: [],
        total: 0,
        limit: 10,
        offset: 0,
      };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));
      const result = await commentsClient.getByUserAddress('0x123');
      expect(result).toEqual(mockResponse);
    });
  });
});
