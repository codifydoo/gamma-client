import { AxiosInstance } from 'axios';
import { 
  SearchRequest, 
  SearchResponse 
} from '../types/search';
import { 
  SearchRequestSchema, 
  SearchResponseSchema 
} from '../z/search';
import { buildOffsetParams } from '../util/pagination';

export class SearchClient {
  constructor(
    private readonly http: AxiosInstance
    
  ) {}

  /**
   * Search markets, events, and profiles
   * @param params - Search parameters
   * @returns Promise<SearchResponse> - Search results
   */
  async query(params: SearchRequest): Promise<SearchResponse> {
    const validatedParams = SearchRequestSchema.parse(params);
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get('/search', { params: queryParams });
      const validatedData = SearchResponseSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to search for "${validatedParams.q}": ${error.message}`);
      }
      throw error;
    }
  }
}
