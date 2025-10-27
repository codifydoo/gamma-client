import { beforeEach, describe, expect, it } from 'vitest';
import { SportsClient } from '../src/clients/sports';
import { ListTeamsResponseSchema } from '../src/z/sports';
import { createMockAxiosInstance, createMockAxiosResponse } from './utils/test-helpers';

describe('SportsClient', () => {
  let sportsClient: SportsClient;
  let mockAxios: any;

  beforeEach(() => {
    mockAxios = createMockAxiosInstance();
    sportsClient = new SportsClient(mockAxios);
  });

  describe('listTeams', () => {
    it('should return list of teams', async () => {
      const mockResponse = {
        data: [
          {
            id: 1,
            name: 'Lakers',
            league: 'NBA',
            record: '50-32',
            logo: 'https://example.com/lakers.png',
            abbreviation: 'LAL',
            alias: 'Los Angeles Lakers',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
          },
        ],
        total: 1,
        limit: 10,
        offset: 0,
      };

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      const result = await sportsClient.listTeams();

      expect(result).toEqual(mockResponse);
      expect(mockAxios.get).toHaveBeenCalledWith('/sports/teams', { params: {} });
    });

    it('should handle query parameters', async () => {
      const params = { limit: 5, league: ['NBA'] };
      const mockResponse = { 
        data: [],
        total: 0,
        limit: 5,
        offset: 0,
      };

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await sportsClient.listTeams(params);

      expect(mockAxios.get).toHaveBeenCalledWith('/sports/teams', {
        params: expect.objectContaining({ limit: '5', league: 'NBA' }),
      });
    });

    it('should validate response schema', async () => {
      const mockResponse = {
        data: [
          {
            id: 1,
            name: 'Test Team',
            league: 'Test League',
            record: null,
            logo: null,
            abbreviation: null,
            alias: null,
            createdAt: null,
            updatedAt: null,
          },
        ],
        total: 1,
        limit: 10,
        offset: 0,
      };

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      const result = await sportsClient.listTeams();
      const validated = ListTeamsResponseSchema.parse(result);

      expect(validated).toEqual(mockResponse);
    });

    it('should handle invalid response schema', async () => {
      const invalidResponse = {
        data: 'not-an-array', // Should be array
      };

      mockAxios.get.mockResolvedValue(createMockAxiosResponse(invalidResponse));

      await expect(sportsClient.listTeams()).rejects.toThrow();
    });
  });

  describe('getMetadata', () => {
    it('should call metadata endpoint', async () => {
      const mockResponse = { data: [] };
      mockAxios.get.mockResolvedValue(createMockAxiosResponse(mockResponse));

      await sportsClient.getMetadata();

      expect(mockAxios.get).toHaveBeenCalledWith('/sports/metadata');
    });
  });
});
