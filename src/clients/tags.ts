import { AxiosInstance } from 'axios';
import { 
  ListTagsRequest, 
  ListTagsResponse, 
  Tag, 
  RelatedTag
} from '../types/tags';
import { 
  ListTagsRequestSchema, 
  ListTagsResponseSchema,
  TagSchema,
  RelatedTagSchema,
  GetTagRelationshipsRequestSchema,
  GetRelatedTagsRequestSchema
} from '../z/tags';
import { buildOffsetParams } from '../util/pagination';

export class TagsClient {
  constructor(
    private readonly http: AxiosInstance
    
  ) {}

  /**
   * List all tags with optional filtering
   * @param params - Query parameters for filtering tags
   * @returns Promise<ListTagsResponse> - List of tags
   */
  async list(params?: ListTagsRequest): Promise<ListTagsResponse> {
    const validatedParams = params ? ListTagsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get('/tags', { params: queryParams });
      const validatedData = ListTagsResponseSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list tags: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a tag by its ID
   * @param id - Tag ID
   * @returns Promise<Tag> - Tag data
   */
  async getById(id: string): Promise<Tag> {
            try {
      const response = await this.http.get(`/tags/${id}`);
      const validatedData = TagSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tag by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a tag by its slug
   * @param slug - Tag slug
   * @returns Promise<Tag> - Tag data
   */
  async getBySlug(slug: string): Promise<Tag> {
            try {
      const response = await this.http.get(`/tags/slug/${slug}`);
      const validatedData = TagSchema.parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tag by slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get related tags relationships by tag ID
   * @param id - Tag ID
   * @param params - Optional query parameters
   * @returns Promise<RelatedTag[]> - Tag relationships
   */
  async getRelationshipsById(id: string, params?: { omit_empty?: boolean; status?: 'active' | 'closed' | 'all' }): Promise<RelatedTag[]> {
    const validatedParams = params ? GetTagRelationshipsRequestSchema.parse({ ...params, id: Number(id) }) : { id: Number(id) };
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get(`/tags/${id}/relationships`, { 
        params: queryParams 
      });
      const validatedData = RelatedTagSchema.array().parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tag relationships for ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get related tags relationships by tag slug
   * @param slug - Tag slug
   * @param params - Optional query parameters
   * @returns Promise<RelatedTag[]> - Tag relationships
   */
  async getRelationshipsBySlug(slug: string, params?: { omit_empty?: boolean; status?: 'active' | 'closed' | 'all' }): Promise<RelatedTag[]> {
    const queryParams = params ? buildOffsetParams(params) : {};
            try {
      const response = await this.http.get(`/tags/slug/${slug}/relationships`, { 
        params: queryParams 
      });
      const validatedData = RelatedTagSchema.array().parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tag relationships for slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags related to a tag ID
   * @param id - Tag ID
   * @param params - Optional query parameters
   * @returns Promise<Tag[]> - Related tags
   */
  async getRelatedToId(id: string, params?: { limit?: number; offset?: number }): Promise<Tag[]> {
    const validatedParams = params ? GetRelatedTagsRequestSchema.parse({ ...params, id }) : { id };
    const queryParams = buildOffsetParams(validatedParams);
            try {
      const response = await this.http.get(`/tags/${id}/related`, { 
        params: queryParams 
      });
      const validatedData = TagSchema.array().parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get related tags for ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags related to a tag slug
   * @param slug - Tag slug
   * @param params - Optional query parameters
   * @returns Promise<Tag[]> - Related tags
   */
  async getRelatedToSlug(slug: string, params?: { limit?: number; offset?: number }): Promise<Tag[]> {
    const queryParams = params ? buildOffsetParams(params) : {};
            try {
      const response = await this.http.get(`/tags/slug/${slug}/related`, { 
        params: queryParams 
      });
      const validatedData = TagSchema.array().parse(response.data);
      
            return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get related tags for slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }
}
