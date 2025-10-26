import { AxiosInstance } from 'axios';
import { 
  ListSeriesRequest, 
  ListSeriesResponse, 
  Series 
} from '../types/series';
import { 
  ListSeriesRequestSchema, 
  ListSeriesResponseSchema,
  SeriesSchema 
} from '../z/series';
import { buildOffsetParams } from '../util/pagination';

export class SeriesClient {
  constructor(
    private readonly http: AxiosInstance
    
  ) {}

  /**
   * List all series with optional filtering
   * @param params - Query parameters for filtering series
   * @returns Promise<ListSeriesResponse> - List of series
   */
  async list(params?: ListSeriesRequest): Promise<ListSeriesResponse> {
    const validatedParams = params ? ListSeriesRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get('/series', { params: queryParams });
      const validatedData = ListSeriesResponseSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list series: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a series by its ID
   * @param id - Series ID
   * @returns Promise<Series> - Series data
   */
  async getById(id: string): Promise<Series> {
            try {
      const response = await this.http.get(`/series/${id}`);
      const validatedData = SeriesSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get series by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }
}
