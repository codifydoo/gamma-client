# Phase 3: Client Implementation

## Overview

This phase implements concrete client methods for all 28+ endpoints across 8 API domains, integrating the type system and validation layer with proper error handling, retry logic, rate limiting, and normalization helpers.

## Goals

- Implement all client methods with proper TypeScript typing
- Integrate Zod validation for request/response validation
- Apply normalization helpers for JSON-encoded array fields
- Implement proper error handling and retry logic
- Create a composed main client exposing all namespaces

## Detailed Tasks

### 1. Base Client Configuration

#### Client Configuration Interface (`src/GammaClient.ts`)
```typescript
export interface GammaClientConfig {
  baseURL?: string;
  timeoutMs?: number;
  retries?: number;
  rateLimit?: {
    burst: number;
    ratePerSec: number;
  };
  cache?: {
    ttlMs?: number;
  };
  userAgent?: string;
}

export const DEFAULT_CONFIG: Required<GammaClientConfig> = {
  baseURL: 'https://gamma-api.polymarket.com',
  timeoutMs: 10_000,
  retries: 2,
  rateLimit: {
    burst: 5,
    ratePerSec: 5,
  },
  cache: {
    ttlMs: 5_000,
  },
  userAgent: 'gamma-client/1.0.0',
};
```

### 2. Health Client Implementation

#### Health Client (`src/clients/health.ts`)
```typescript
import { AxiosInstance } from 'axios';
import { HealthCheckResponse } from '../types/health';
import { HealthCheckResponseSchema } from '../z/health';

export class HealthClient {
  constructor(
    private http: AxiosInstance,
    private cache?: TTLCache<HealthCheckResponse>
  ) {}

  /**
   * Check the health status of the Gamma API
   * @returns Promise<HealthCheckResponse> - Health check response
   */
  async check(): Promise<HealthCheckResponse> {
    const cacheKey = 'health:check';
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/health');
      const validatedData = HealthCheckResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Health check failed: ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 3. Sports Client Implementation

#### Sports Client (`src/clients/sports.ts`)
```typescript
import { AxiosInstance } from 'axios';
import { 
  ListTeamsRequest, 
  ListTeamsResponse, 
  SportsMetadataResponse 
} from '../types/sports';
import { 
  ListTeamsRequestSchema, 
  ListTeamsResponseSchema,
  SportsMetadataResponseSchema 
} from '../z/sports';
import { buildOffsetParams } from '../util/pagination';

export class SportsClient {
  constructor(
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * List all sports teams with optional filtering
   * @param params - Query parameters for filtering teams
   * @returns Promise<ListTeamsResponse> - List of teams
   */
  async listTeams(params?: ListTeamsRequest): Promise<ListTeamsResponse> {
    const validatedParams = params ? ListTeamsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `sports:teams:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/sports/teams', { params: queryParams });
      const validatedData = ListTeamsResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
    const cacheKey = 'sports:metadata';
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/sports/metadata');
      const validatedData = SportsMetadataResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get sports metadata: ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 4. Tags Client Implementation

#### Tags Client (`src/clients/tags.ts`)
```typescript
import { AxiosInstance } from 'axios';
import { 
  ListTagsRequest, 
  ListTagsResponse, 
  Tag, 
  TagRelationships,
  GetTagRelationshipsRequest,
  GetRelatedTagsRequest
} from '../types/tags';
import { 
  ListTagsRequestSchema, 
  ListTagsResponseSchema,
  TagSchema,
  TagRelationshipsSchema,
  GetTagRelationshipsRequestSchema,
  GetRelatedTagsRequestSchema
} from '../z/tags';
import { buildOffsetParams } from '../util/pagination';

export class TagsClient {
  constructor(
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * List all tags with optional filtering
   * @param params - Query parameters for filtering tags
   * @returns Promise<ListTagsResponse> - List of tags
   */
  async list(params?: ListTagsRequest): Promise<ListTagsResponse> {
    const validatedParams = params ? ListTagsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `tags:list:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/tags', { params: queryParams });
      const validatedData = ListTagsResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
    const cacheKey = `tags:by-id:${id}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/tags/${id}`);
      const validatedData = TagSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
    const cacheKey = `tags:by-slug:${slug}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/tags/slug/${slug}`);
      const validatedData = TagSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
   * @param params - Request parameters
   * @returns Promise<TagRelationships> - Tag relationships
   */
  async getRelationshipsById(params: GetTagRelationshipsRequest): Promise<TagRelationships> {
    const validatedParams = GetTagRelationshipsRequestSchema.parse(params);
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `tags:relationships:${params.id}:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/tags/${params.id}/relationships`, { 
        params: queryParams 
      });
      const validatedData = TagRelationshipsSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tag relationships for ID ${params.id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get related tags relationships by tag slug
   * @param params - Request parameters
   * @returns Promise<TagRelationships> - Tag relationships
   */
  async getRelationshipsBySlug(params: GetTagRelationshipsRequest & { slug: string }): Promise<TagRelationships> {
    const validatedParams = GetTagRelationshipsRequestSchema.parse(params);
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `tags:relationships:slug:${params.slug}:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/tags/slug/${params.slug}/relationships`, { 
        params: queryParams 
      });
      const validatedData = TagRelationshipsSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tag relationships for slug ${params.slug}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags related to a tag ID
   * @param params - Request parameters
   * @returns Promise<Tag[]> - Related tags
   */
  async getRelatedToId(params: GetRelatedTagsRequest): Promise<Tag[]> {
    const validatedParams = GetRelatedTagsRequestSchema.parse(params);
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `tags:related:${params.id}:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/tags/${params.id}/related`, { 
        params: queryParams 
      });
      const validatedData = TagSchema.array().parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get related tags for ID ${params.id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags related to a tag slug
   * @param params - Request parameters
   * @returns Promise<Tag[]> - Related tags
   */
  async getRelatedToSlug(params: GetRelatedTagsRequest & { slug: string }): Promise<Tag[]> {
    const validatedParams = GetRelatedTagsRequestSchema.parse(params);
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `tags:related:slug:${params.slug}:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/tags/slug/${params.slug}/related`, { 
        params: queryParams 
      });
      const validatedData = TagSchema.array().parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get related tags for slug ${params.slug}: ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 5. Events Client Implementation

#### Events Client (`src/clients/events.ts`)
```typescript
import { AxiosInstance } from 'axios';
import { 
  ListEventsRequest, 
  ListEventsResponse, 
  Event, 
  Tag 
} from '../types/events';
import { 
  ListEventsRequestSchema, 
  ListEventsResponseSchema,
  EventSchema 
} from '../z/events';
import { TagSchema } from '../z/tags';
import { buildOffsetParams } from '../util/pagination';

export class EventsClient {
  constructor(
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * List all events with optional filtering
   * @param params - Query parameters for filtering events
   * @returns Promise<ListEventsResponse> - List of events
   */
  async list(params?: ListEventsRequest): Promise<ListEventsResponse> {
    const validatedParams = params ? ListEventsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `events:list:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/events', { params: queryParams });
      const validatedData = ListEventsResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list events: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get an event by its ID
   * @param id - Event ID
   * @returns Promise<Event> - Event data
   */
  async getById(id: string): Promise<Event> {
    const cacheKey = `events:by-id:${id}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/events/${id}`);
      const validatedData = EventSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get event by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags for an event
   * @param eventId - Event ID
   * @returns Promise<Tag[]> - Event tags
   */
  async getTags(eventId: string): Promise<Tag[]> {
    const cacheKey = `events:tags:${eventId}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/events/${eventId}/tags`);
      const validatedData = TagSchema.array().parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tags for event ${eventId}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get an event by its slug
   * @param slug - Event slug
   * @returns Promise<Event> - Event data
   */
  async getBySlug(slug: string): Promise<Event> {
    const cacheKey = `events:by-slug:${slug}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/events/slug/${slug}`);
      const validatedData = EventSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get event by slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 6. Markets Client Implementation

#### Markets Client (`src/clients/markets.ts`)
```typescript
import { AxiosInstance } from 'axios';
import { 
  ListMarketsRequest, 
  ListMarketsResponse, 
  Market, 
  Tag 
} from '../types/markets';
import { 
  ListMarketsRequestSchema, 
  ListMarketsResponseSchema,
  MarketSchema 
} from '../z/markets';
import { TagSchema } from '../z/tags';
import { buildOffsetParams } from '../util/pagination';
import { parseJsonArray, toNumberArray } from '../util/normalize';

export class MarketsClient {
  constructor(
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * List all markets with optional filtering
   * @param params - Query parameters for filtering markets
   * @returns Promise<ListMarketsResponse> - List of markets
   */
  async list(params?: ListMarketsRequest): Promise<ListMarketsResponse> {
    const validatedParams = params ? ListMarketsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `markets:list:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/markets', { params: queryParams });
      const validatedData = ListMarketsResponseSchema.parse(response.data);
      
      // Normalize JSON-encoded arrays in market data
      const normalizedData = {
        ...validatedData,
        data: validatedData.data.map(market => this.normalizeMarket(market))
      };
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, normalizedData);
      }
      
      return normalizedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list markets: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a market by its ID
   * @param id - Market ID
   * @returns Promise<Market> - Market data
   */
  async getById(id: string): Promise<Market> {
    const cacheKey = `markets:by-id:${id}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/markets/${id}`);
      const validatedData = MarketSchema.parse(response.data);
      const normalizedData = this.normalizeMarket(validatedData);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, normalizedData);
      }
      
      return normalizedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get market by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags for a market
   * @param marketId - Market ID
   * @returns Promise<Tag[]> - Market tags
   */
  async getTags(marketId: string): Promise<Tag[]> {
    const cacheKey = `markets:tags:${marketId}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/markets/${marketId}/tags`);
      const validatedData = TagSchema.array().parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tags for market ${marketId}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a market by its slug
   * @param slug - Market slug
   * @returns Promise<Market> - Market data
   */
  async getBySlug(slug: string): Promise<Market> {
    const cacheKey = `markets:by-slug:${slug}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/markets/slug/${slug}`);
      const validatedData = MarketSchema.parse(response.data);
      const normalizedData = this.normalizeMarket(validatedData);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, normalizedData);
      }
      
      return normalizedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get market by slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Normalize market data by parsing JSON-encoded arrays
   * @param market - Raw market data
   * @returns Market - Normalized market data
   */
  private normalizeMarket(market: any): Market {
    return {
      ...market,
      outcomes: parseJsonArray<string>(market.outcomes) ?? [],
      outcomePrices: toNumberArray(market.outcomePrices) ?? [],
      clobTokenIds: parseJsonArray<string>(market.clobTokenIds) ?? [],
    };
  }
}
```

### 7. Series Client Implementation

#### Series Client (`src/clients/series.ts`)
```typescript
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
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * List all series with optional filtering
   * @param params - Query parameters for filtering series
   * @returns Promise<ListSeriesResponse> - List of series
   */
  async list(params?: ListSeriesRequest): Promise<ListSeriesResponse> {
    const validatedParams = params ? ListSeriesRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `series:list:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/series', { params: queryParams });
      const validatedData = ListSeriesResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
    const cacheKey = `series:by-id:${id}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/series/${id}`);
      const validatedData = SeriesSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get series by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 8. Comments Client Implementation

#### Comments Client (`src/clients/comments.ts`)
```typescript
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
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * List all comments with optional filtering
   * @param params - Query parameters for filtering comments
   * @returns Promise<ListCommentsResponse> - List of comments
   */
  async list(params?: ListCommentsRequest): Promise<ListCommentsResponse> {
    const validatedParams = params ? ListCommentsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `comments:list:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/comments', { params: queryParams });
      const validatedData = ListCommentsResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
    const cacheKey = `comments:by-id:${id}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/comments/${id}`);
      const validatedData = CommentSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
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
    const cacheKey = `comments:by-user:${address}:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get(`/comments/user/${address}`, { params: queryParams });
      const validatedData = ListCommentsResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get comments for user ${address}: ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 9. Search Client Implementation

#### Search Client (`src/clients/search.ts`)
```typescript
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
    private http: AxiosInstance,
    private cache?: TTLCache<any>
  ) {}

  /**
   * Search markets, events, and profiles
   * @param params - Search parameters
   * @returns Promise<SearchResponse> - Search results
   */
  async query(params: SearchRequest): Promise<SearchResponse> {
    const validatedParams = SearchRequestSchema.parse(params);
    const queryParams = buildOffsetParams(validatedParams);
    const cacheKey = `search:${validatedParams.q}:${JSON.stringify(queryParams)}`;
    
    // Check cache first
    if (this.cache) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached;
      }
    }

    try {
      const response = await this.http.get('/search', { params: queryParams });
      const validatedData = SearchResponseSchema.parse(response.data);
      
      // Cache the result
      if (this.cache) {
        this.cache.set(cacheKey, validatedData);
      }
      
      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to search for "${validatedParams.q}": ${error.message}`);
      }
      throw error;
    }
  }
}
```

### 10. Main Client Composition

#### Main Gamma Client (`src/GammaClient.ts`)
```typescript
import { AxiosInstance } from 'axios';
import { createAxios } from './http/axios';
import { TokenBucket } from './core/ratelimit';
import { TTLCache } from './core/cache';
import { HealthClient } from './clients/health';
import { SportsClient } from './clients/sports';
import { TagsClient } from './clients/tags';
import { EventsClient } from './clients/events';
import { MarketsClient } from './clients/markets';
import { SeriesClient } from './clients/series';
import { CommentsClient } from './clients/comments';
import { SearchClient } from './clients/search';

export interface GammaClientConfig {
  baseURL?: string;
  timeoutMs?: number;
  retries?: number;
  rateLimit?: {
    burst: number;
    ratePerSec: number;
  };
  cache?: {
    ttlMs?: number;
  };
  userAgent?: string;
}

export const DEFAULT_CONFIG: Required<GammaClientConfig> = {
  baseURL: 'https://gamma-api.polymarket.com',
  timeoutMs: 10_000,
  retries: 2,
  rateLimit: {
    burst: 5,
    ratePerSec: 5,
  },
  cache: {
    ttlMs: 5_000,
  },
  userAgent: 'gamma-client/1.0.0',
};

export class GammaClient {
  public readonly health: HealthClient;
  public readonly sports: SportsClient;
  public readonly tags: TagsClient;
  public readonly events: EventsClient;
  public readonly markets: MarketsClient;
  public readonly series: SeriesClient;
  public readonly comments: CommentsClient;
  public readonly search: SearchClient;

  private readonly http: AxiosInstance;
  private readonly rateLimiter: TokenBucket;
  private readonly cache?: TTLCache<any>;

  constructor(config: GammaClientConfig = {}) {
    const mergedConfig = { ...DEFAULT_CONFIG, ...config };
    
    // Initialize HTTP client
    this.http = createAxios({
      baseURL: mergedConfig.baseURL,
      timeoutMs: mergedConfig.timeoutMs,
      userAgent: mergedConfig.userAgent,
    });

    // Initialize rate limiter
    this.rateLimiter = new TokenBucket(mergedConfig.rateLimit);

    // Initialize cache if enabled
    if (mergedConfig.cache.ttlMs > 0) {
      this.cache = new TTLCache(mergedConfig.cache.ttlMs);
    }

    // Initialize client namespaces
    this.health = new HealthClient(this.http, this.cache);
    this.sports = new SportsClient(this.http, this.cache);
    this.tags = new TagsClient(this.http, this.cache);
    this.events = new EventsClient(this.http, this.cache);
    this.markets = new MarketsClient(this.http, this.cache);
    this.series = new SeriesClient(this.http, this.cache);
    this.comments = new CommentsClient(this.http, this.cache);
    this.search = new SearchClient(this.http, this.cache);

    // Add rate limiting interceptor
    this.http.interceptors.request.use(async (config) => {
      await this.rateLimiter.acquire();
      return config;
    });
  }

  /**
   * Clear the cache
   */
  clearCache(): void {
    this.cache?.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): { size: number } | null {
    return this.cache ? { size: this.cache.size() } : null;
  }
}
```

### 11. Public API Exports

#### Main Export (`src/index.ts`)
```typescript
// Main client
export { GammaClient, type GammaClientConfig } from './GammaClient';

// Type exports
export * from './types/health';
export * from './types/sports';
export * from './types/tags';
export * from './types/events';
export * from './types/markets';
export * from './types/series';
export * from './types/comments';
export * from './types/search';

// Utility exports
export { parseJsonArray, toNumber, toNumberArray, toStringArray } from './util/normalize';
export { buildCursorParams, buildOffsetParams } from './util/pagination';

// Core utilities (for advanced usage)
export { TokenBucket } from './core/ratelimit';
export { TTLCache } from './core/cache';
export { RetryManager } from './core/retry';
```

## Error Handling Patterns

### Standard Error Handling
```typescript
try {
  const result = await client.markets.getById('123');
  return result;
} catch (error) {
  if (error instanceof Error) {
    console.error('API Error:', error.message);
  }
  throw error;
}
```

### Custom Error Types
```typescript
export class GammaClientError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly endpoint?: string
  ) {
    super(message);
    this.name = 'GammaClientError';
  }
}
```

## Deliverables Checklist

- [ ] `src/GammaClient.ts` - Main client configuration and composition
- [ ] `src/clients/health.ts` - Health client implementation
- [ ] `src/clients/sports.ts` - Sports client implementation (2 methods)
- [ ] `src/clients/tags.ts` - Tags client implementation (8 methods)
- [ ] `src/clients/events.ts` - Events client implementation (4 methods)
- [ ] `src/clients/markets.ts` - Markets client implementation (4 methods) with normalization
- [ ] `src/clients/series.ts` - Series client implementation (2 methods)
- [ ] `src/clients/comments.ts` - Comments client implementation (3 methods)
- [ ] `src/clients/search.ts` - Search client implementation (1 method)
- [ ] `src/index.ts` - Public API exports
- [ ] Error handling patterns implemented
- [ ] Rate limiting integrated
- [ ] Caching integrated
- [ ] Normalization helpers applied to markets

## Dependencies

- Phase 1: Project Foundation & Infrastructure (completed)
- Phase 2: Type System & Validation Layer (completed)

## Next Phase

Phase 4: Testing & Quality Assurance - Write comprehensive unit tests achieving 90%+ coverage.
