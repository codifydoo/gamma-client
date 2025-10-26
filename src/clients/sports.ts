import { AxiosInstance } from 'axios';
import { ListTeamsRequest, ListTeamsResponse, SportsMetadataResponse } from '../types/sports';
import { buildOffsetParams } from '../util/pagination';
import {
  ListTeamsRequestSchema,
  ListTeamsResponseSchema,
  SportsMetadataResponseSchema,
} from '../z/sports';

export class SportsClient {
  constructor(private readonly http: AxiosInstance) {}

  /**
   * List all sports teams with optional filtering
   * @param params - Query parameters for filtering teams
   * @returns Promise<ListTeamsResponse> - List of teams
   */
  async listTeams(params?: ListTeamsRequest): Promise<ListTeamsResponse> {
    const validatedParams = params ? ListTeamsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);

    try {
      const response = await this.http.get('/sports/teams', { params: queryParams });
      const validatedData = ListTeamsResponseSchema.parse(response.data);

      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list teams: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get sports metadata information
   * @returns Promise<SportsMetadataResponse> - Sports metadata
   */
  async getMetadata(): Promise<SportsMetadataResponse> {
    try {
      const response = await this.http.get('/sports/metadata');
      const validatedData = SportsMetadataResponseSchema.parse(response.data);

      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get sports metadata: ${error.message}`);
      }
      throw error;
    }
  }
}
