import { AxiosInstance } from 'axios';
import { 
  ListCommentsRequest, 
  ListCommentsResponse, 
  Comment 
} from '../types/comments';
import { 
  ListCommentsRequestSchema, 
  ListCommentsResponseSchema,
  CommentSchema 
} from '../z/comments';
import { buildOffsetParams } from '../util/pagination';

export class CommentsClient {
  constructor(
    private readonly http: AxiosInstance
    
  ) {}

  /**
   * List all comments with optional filtering
   * @param params - Query parameters for filtering comments
   * @returns Promise<ListCommentsResponse> - List of comments
   */
  async list(params?: ListCommentsRequest): Promise<ListCommentsResponse> {
    const validatedParams = params ? ListCommentsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get('/comments', { params: queryParams });
      const validatedData = ListCommentsResponseSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list comments: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a comment by its ID
   * @param id - Comment ID
   * @returns Promise<Comment> - Comment data
   */
  async getById(id: string): Promise<Comment> {
            try {
      const response = await this.http.get(`/comments/${id}`);
      const validatedData = CommentSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get comment by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get comments by user address
   * @param address - User address
   * @param params - Optional query parameters
   * @returns Promise<ListCommentsResponse> - List of user comments
   */
  async getByUserAddress(address: string, params?: { limit?: number; offset?: number }): Promise<ListCommentsResponse> {
    const validatedParams = params ? ListCommentsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get(`/comments/user/${address}`, { params: queryParams });
      const validatedData = ListCommentsResponseSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get comments for user ${address}: ${error.message}`);
      }
      throw error;
    }
  }
}
