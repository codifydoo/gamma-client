# Phase 2: Type System & Validation Layer

## Overview

This phase focuses on extracting complete schemas from the Polymarket Gamma API documentation and creating comprehensive TypeScript types and Zod validators for all 8 API domains.

## Goals

- Extract complete schemas from both rendered docs and view-source for all endpoints
- Create strict TypeScript interfaces for all request/response types
- Implement Zod schemas for runtime validation
- Handle JSON-encoded array fields and normalization requirements

## Critical Instructions

**For every endpoint, you MUST:**
1. Open the rendered documentation page
2. Open the page source (`view-source:https://...`) to extract full schemas
3. Capture ALL nested child objects and field types
4. Mirror exact API field names in response types (don't convert to camelCase)
5. Create separate request and response type files
6. Implement Zod schemas that match the TypeScript interfaces exactly

## Detailed Tasks

### 1. Health Endpoint Types

#### Documentation Sources
- **Health Check**: `https://docs.polymarket.com/api-reference/health/health-check`

#### TypeScript Types (`src/types/health.ts`)
```typescript
export interface HealthCheckRequest {
  // No parameters for health check
}

export interface HealthCheckResponse {
  status: string;
  timestamp: string;
  version?: string;
  uptime?: number;
  // Add any additional fields found in view-source
}
```

#### Zod Schema (`src/z/health.ts`)
```typescript
import { z } from 'zod';

export const HealthCheckRequestSchema = z.object({});

export const HealthCheckResponseSchema = z.object({
  status: z.string(),
  timestamp: z.string(),
  version: z.string().optional(),
  uptime: z.number().optional(),
  // Mirror all fields from TypeScript interface
});
```

### 2. Sports Endpoint Types

#### Documentation Sources
- **List Teams**: `https://docs.polymarket.com/api-reference/sports/list-teams`
- **Sports Metadata**: `https://docs.polymarket.com/api-reference/sports/get-sports-metadata-information`

#### TypeScript Types (`src/types/sports.ts`)
```typescript
export interface ListTeamsRequest {
  limit?: number;
  offset?: number;
  sport?: string;
  league?: string;
  // Extract all query parameters from docs
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  sport: string;
  league?: string;
  logo?: string;
  // Add all fields from view-source
}

export interface ListTeamsResponse {
  data: Team[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
  // Include pagination metadata
}

export interface SportsMetadataRequest {
  // No parameters typically
}

export interface SportsMetadataResponse {
  sports: Array<{
    id: string;
    name: string;
    slug: string;
    leagues?: Array<{
      id: string;
      name: string;
      slug: string;
    }>;
  }>;
  // Extract complete structure from view-source
}
```

#### Zod Schema (`src/z/sports.ts`)
```typescript
import { z } from 'zod';

export const ListTeamsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  sport: z.string().optional(),
  league: z.string().optional(),
});

export const TeamSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  sport: z.string(),
  league: z.string().optional(),
  logo: z.string().optional(),
});

export const ListTeamsResponseSchema = z.object({
  data: z.array(TeamSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const SportsMetadataRequestSchema = z.object({});

export const SportsMetadataResponseSchema = z.object({
  sports: z.array(z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    leagues: z.array(z.object({
      id: z.string(),
      name: z.string(),
      slug: z.string(),
    })).optional(),
  })),
});
```

### 3. Tags Endpoint Types (8 endpoints)

#### Documentation Sources
- **List Tags**: `https://docs.polymarket.com/api-reference/tags/list-tags`
- **Get Tag by ID**: `https://docs.polymarket.com/api-reference/tags/get-tag-by-id`
- **Get Tag by Slug**: `https://docs.polymarket.com/api-reference/tags/get-tag-by-slug`
- **Get Related Tags by ID**: `https://docs.polymarket.com/api-reference/tags/get-related-tags-relationships-by-tag-id`
- **Get Related Tags by Slug**: `https://docs.polymarket.com/api-reference/tags/get-related-tags-relationships-by-tag-slug`
- **Get Tags Related to ID**: `https://docs.polymarket.com/api-reference/tags/get-tags-related-to-a-tag-id`
- **Get Tags Related to Slug**: `https://docs.polymarket.com/api-reference/tags/get-tags-related-to-a-tag-slug`

#### TypeScript Types (`src/types/tags.ts`)
```typescript
export interface ListTagsRequest {
  limit?: number;
  offset?: number;
  category?: string;
  search?: string;
  // Extract all query parameters
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  category?: string;
  parentId?: string;
  children?: Tag[];
  metadata?: Record<string, unknown>;
  // Include all fields from view-source
}

export interface ListTagsResponse {
  data: Tag[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface GetTagByIdRequest {
  id: string;
}

export interface GetTagBySlugRequest {
  slug: string;
}

export interface TagRelationship {
  id: string;
  type: string;
  strength: number;
  relatedTag: Tag;
  // Extract relationship structure
}

export interface TagRelationships {
  tag: Tag;
  relationships: TagRelationship[];
  total: number;
}

export interface GetTagRelationshipsRequest {
  id: string;
  limit?: number;
  offset?: number;
}

export interface GetRelatedTagsRequest {
  id: string;
  limit?: number;
  offset?: number;
}
```

#### Zod Schema (`src/z/tags.ts`)
```typescript
import { z } from 'zod';

export const ListTagsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  category: z.string().optional(),
  search: z.string().optional(),
});

export const TagSchema: z.ZodType<Tag> = z.lazy(() => z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  parentId: z.string().optional(),
  children: z.array(TagSchema).optional(),
  metadata: z.record(z.unknown()).optional(),
}));

export const ListTagsResponseSchema = z.object({
  data: z.array(TagSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const GetTagByIdRequestSchema = z.object({
  id: z.string(),
});

export const GetTagBySlugRequestSchema = z.object({
  slug: z.string(),
});

export const TagRelationshipSchema = z.object({
  id: z.string(),
  type: z.string(),
  strength: z.number(),
  relatedTag: TagSchema,
});

export const TagRelationshipsSchema = z.object({
  tag: TagSchema,
  relationships: z.array(TagRelationshipSchema),
  total: z.number(),
});

export const GetTagRelationshipsRequestSchema = z.object({
  id: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
});

export const GetRelatedTagsRequestSchema = z.object({
  id: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
});
```

### 4. Events Endpoint Types (4 endpoints)

#### Documentation Sources
- **List Events**: `https://docs.polymarket.com/api-reference/events/list-events`
- **Get Event by ID**: `https://docs.polymarket.com/api-reference/events/get-event-by-id`
- **Get Event Tags**: `https://docs.polymarket.com/api-reference/events/get-event-tags`
- **Get Event by Slug**: `https://docs.polymarket.com/api-reference/events/get-event-by-slug`

#### TypeScript Types (`src/types/events.ts`)
```typescript
export interface ListEventsRequest {
  limit?: number;
  offset?: number;
  active?: boolean;
  category?: string;
  tags?: string[];
  startDate?: string;
  endDate?: string;
  // Extract all query parameters
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description?: string;
  category: string;
  status: string;
  startDate: string;
  endDate?: string;
  resolutionDate?: string;
  tags: Tag[];
  markets: Market[];
  metadata?: Record<string, unknown>;
  // Include all fields from view-source
}

export interface ListEventsResponse {
  data: Event[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface GetEventByIdRequest {
  id: string;
}

export interface GetEventTagsRequest {
  eventId: string;
}

export interface GetEventBySlugRequest {
  slug: string;
}
```

#### Zod Schema (`src/z/events.ts`)
```typescript
import { z } from 'zod';
import { TagSchema } from './tags';

export const ListEventsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  active: z.boolean().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const EventSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  category: z.string(),
  status: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  resolutionDate: z.string().optional(),
  tags: z.array(TagSchema),
  markets: z.array(z.unknown()), // Will be defined in markets schema
  metadata: z.record(z.unknown()).optional(),
});

export const ListEventsResponseSchema = z.object({
  data: z.array(EventSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const GetEventByIdRequestSchema = z.object({
  id: z.string(),
});

export const GetEventTagsRequestSchema = z.object({
  eventId: z.string(),
});

export const GetEventBySlugRequestSchema = z.object({
  slug: z.string(),
});
```

### 5. Markets Endpoint Types (4 endpoints)

#### Documentation Sources
- **List Markets**: `https://docs.polymarket.com/api-reference/markets/list-markets`
- **Get Market by ID**: `https://docs.polymarket.com/api-reference/markets/get-market-by-id`
- **Get Market Tags**: `https://docs.polymarket.com/api-reference/markets/get-market-tags-by-id`
- **Get Market by Slug**: `https://docs.polymarket.com/api-reference/markets/get-market-by-slug`

#### TypeScript Types (`src/types/markets.ts`)
```typescript
export interface ListMarketsRequest {
  limit?: number;
  offset?: number;
  active?: boolean;
  eventId?: string;
  category?: string;
  tags?: string[];
  // Extract all query parameters
}

export interface Market {
  id: string;
  title: string;
  slug: string;
  description?: string;
  category: string;
  status: string;
  eventId: string;
  event?: Event;
  outcomes: string[]; // JSON-encoded string in API
  outcomePrices: number[]; // JSON-encoded string in API
  clobTokenIds: string[]; // JSON-encoded string in API
  volume: number;
  liquidity: number;
  endDate?: string;
  resolutionDate?: string;
  tags: Tag[];
  metadata?: Record<string, unknown>;
  // Include all fields from view-source
}

export interface ListMarketsResponse {
  data: Market[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface GetMarketByIdRequest {
  id: string;
}

export interface GetMarketTagsRequest {
  marketId: string;
}

export interface GetMarketBySlugRequest {
  slug: string;
}
```

#### Zod Schema (`src/z/markets.ts`)
```typescript
import { z } from 'zod';
import { TagSchema } from './tags';

export const ListMarketsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  active: z.boolean().optional(),
  eventId: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const MarketSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  category: z.string(),
  status: z.string(),
  eventId: z.string(),
  event: z.unknown().optional(), // Will be EventSchema when imported
  outcomes: z.string(), // JSON-encoded string
  outcomePrices: z.string(), // JSON-encoded string
  clobTokenIds: z.string(), // JSON-encoded string
  volume: z.number(),
  liquidity: z.number(),
  endDate: z.string().optional(),
  resolutionDate: z.string().optional(),
  tags: z.array(TagSchema),
  metadata: z.record(z.unknown()).optional(),
});

export const ListMarketsResponseSchema = z.object({
  data: z.array(MarketSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const GetMarketByIdRequestSchema = z.object({
  id: z.string(),
});

export const GetMarketTagsRequestSchema = z.object({
  marketId: z.string(),
});

export const GetMarketBySlugRequestSchema = z.object({
  slug: z.string(),
});
```

### 6. Series Endpoint Types (2 endpoints)

#### Documentation Sources
- **List Series**: `https://docs.polymarket.com/api-reference/series/list-series`
- **Get Series by ID**: `https://docs.polymarket.com/api-reference/series/get-series-by-id`

#### TypeScript Types (`src/types/series.ts`)
```typescript
export interface ListSeriesRequest {
  limit?: number;
  offset?: number;
  active?: boolean;
  category?: string;
  // Extract all query parameters
}

export interface Series {
  id: string;
  title: string;
  slug: string;
  description?: string;
  category: string;
  status: string;
  events: Event[];
  markets: Market[];
  tags: Tag[];
  metadata?: Record<string, unknown>;
  // Include all fields from view-source
}

export interface ListSeriesResponse {
  data: Series[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface GetSeriesByIdRequest {
  id: string;
}
```

#### Zod Schema (`src/z/series.ts`)
```typescript
import { z } from 'zod';
import { TagSchema } from './tags';

export const ListSeriesRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  active: z.boolean().optional(),
  category: z.string().optional(),
});

export const SeriesSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  category: z.string(),
  status: z.string(),
  events: z.array(z.unknown()), // Will be EventSchema when imported
  markets: z.array(z.unknown()), // Will be MarketSchema when imported
  tags: z.array(TagSchema),
  metadata: z.record(z.unknown()).optional(),
});

export const ListSeriesResponseSchema = z.object({
  data: z.array(SeriesSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const GetSeriesByIdRequestSchema = z.object({
  id: z.string(),
});
```

### 7. Comments Endpoint Types (3 endpoints)

#### Documentation Sources
- **List Comments**: `https://docs.polymarket.com/api-reference/comments/list-comments`
- **Get Comment by ID**: `https://docs.polymarket.com/api-reference/comments/get-comments-by-comment-id`
- **Get Comments by User**: `https://docs.polymarket.com/api-reference/comments/get-comments-by-user-address`

#### TypeScript Types (`src/types/comments.ts`)
```typescript
export interface ListCommentsRequest {
  limit?: number;
  offset?: number;
  marketId?: string;
  eventId?: string;
  parentId?: string;
  // Extract all query parameters
}

export interface Comment {
  id: string;
  content: string;
  author: string;
  authorAddress: string;
  marketId?: string;
  eventId?: string;
  parentId?: string;
  replies: Comment[];
  createdAt: string;
  updatedAt: string;
  likes: number;
  dislikes: number;
  metadata?: Record<string, unknown>;
  // Include all fields from view-source
}

export interface ListCommentsResponse {
  data: Comment[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface GetCommentByIdRequest {
  id: string;
}

export interface GetCommentsByUserRequest {
  address: string;
  limit?: number;
  offset?: number;
}
```

#### Zod Schema (`src/z/comments.ts`)
```typescript
import { z } from 'zod';

export const ListCommentsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  marketId: z.string().optional(),
  eventId: z.string().optional(),
  parentId: z.string().optional(),
});

export const CommentSchema: z.ZodType<Comment> = z.lazy(() => z.object({
  id: z.string(),
  content: z.string(),
  author: z.string(),
  authorAddress: z.string(),
  marketId: z.string().optional(),
  eventId: z.string().optional(),
  parentId: z.string().optional(),
  replies: z.array(CommentSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
  likes: z.number(),
  dislikes: z.number(),
  metadata: z.record(z.unknown()).optional(),
}));

export const ListCommentsResponseSchema = z.object({
  data: z.array(CommentSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
});

export const GetCommentByIdRequestSchema = z.object({
  id: z.string(),
});

export const GetCommentsByUserRequestSchema = z.object({
  address: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
});
```

### 8. Search Endpoint Types

#### Documentation Sources
- **Search**: `https://docs.polymarket.com/api-reference/search/search-markets-events-and-profiles`

#### TypeScript Types (`src/types/search.ts`)
```typescript
export interface SearchRequest {
  q: string;
  limit?: number;
  offset?: number;
  types?: ('market' | 'event' | 'profile')[];
  category?: string;
  tags?: string[];
  // Extract all query parameters
}

export interface SearchResult {
  type: 'market' | 'event' | 'profile';
  id: string;
  title: string;
  slug: string;
  description?: string;
  category?: string;
  score: number;
  metadata?: Record<string, unknown>;
  // Include all fields from view-source
}

export interface SearchResponse {
  data: SearchResult[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
  query: string;
  // Include all fields from view-source
}
```

#### Zod Schema (`src/z/search.ts`)
```typescript
import { z } from 'zod';

export const SearchRequestSchema = z.object({
  q: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
  types: z.array(z.enum(['market', 'event', 'profile'])).optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const SearchResultSchema = z.object({
  type: z.enum(['market', 'event', 'profile']),
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  score: z.number(),
  metadata: z.record(z.unknown()).optional(),
});

export const SearchResponseSchema = z.object({
  data: z.array(SearchResultSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  hasMore: z.boolean(),
  query: z.string(),
});
```

## Schema Extraction Process

### Step-by-Step Instructions

1. **For each endpoint:**
   - Open the documentation URL in your browser
   - Right-click → "View Page Source" (or `view-source:` URL)
   - Search for JSON examples in the source
   - Extract ALL fields, including nested objects
   - Note any JSON-encoded string fields (like `outcomes`, `outcomePrices`, `clobTokenIds`)

2. **Create TypeScript interfaces:**
   - Use exact API field names (don't convert to camelCase)
   - Include all optional fields with `?`
   - Create separate request and response interfaces
   - Use proper TypeScript types (string, number, boolean, arrays, objects)

3. **Create Zod schemas:**
   - Mirror the TypeScript interfaces exactly
   - Use appropriate Zod validators (`z.string()`, `z.number()`, etc.)
   - Handle optional fields with `.optional()`
   - Use `z.lazy()` for recursive types (like nested comments or tags)

4. **Handle JSON-encoded arrays:**
   - Keep as `z.string()` in Zod schemas
   - Will be normalized in Phase 3 using the utility functions

## Deliverables Checklist

- [x] `src/types/health.ts` - Health endpoint types
- [x] `src/z/health.ts` - Health Zod schemas
- [x] `src/types/sports.ts` - Sports endpoint types
- [x] `src/z/sports.ts` - Sports Zod schemas
- [x] `src/types/tags.ts` - Tags endpoint types (8 endpoints)
- [x] `src/z/tags.ts` - Tags Zod schemas
- [x] `src/types/events.ts` - Events endpoint types (4 endpoints)
- [x] `src/z/events.ts` - Events Zod schemas
- [x] `src/types/markets.ts` - Markets endpoint types (4 endpoints)
- [x] `src/z/markets.ts` - Markets Zod schemas
- [x] `src/types/series.ts` - Series endpoint types (2 endpoints)
- [x] `src/z/series.ts` - Series Zod schemas
- [x] `src/types/comments.ts` - Comments endpoint types (3 endpoints)
- [x] `src/z/comments.ts` - Comments Zod schemas
- [x] `src/types/search.ts` - Search endpoint types
- [x] `src/z/search.ts` - Search Zod schemas

## Dependencies

- Phase 1: Project Foundation & Infrastructure (completed)

## Phase 2 Completion Status

✅ **COMPLETED** - All TypeScript types and Zod schemas have been successfully created for all 8 API domains:

- **Health**: 1 endpoint with complete request/response types and schemas (scraped from view-source)
- **Sports**: 2 endpoints (list teams, sports metadata) with complete type coverage and all fields extracted
- **Tags**: 8 endpoints with recursive Tag type support and complete RelatedTag relationships
- **Events**: 4 endpoints with complete Event schemas including ImageOptimization, Chat, and Tag cross-references
- **Markets**: 4 endpoints with complete Market schemas including JSON-encoded array fields (outcomes, outcomePrices, clobTokenIds)
- **Series**: 2 endpoints with complete Series schemas and cross-references
- **Comments**: 3 endpoints with complete Comment schemas including CommentProfile, CommentPosition, and Reaction types
- **Search**: 1 endpoint with complete SearchResult types (SearchMarket, SearchEvent, SearchProfile, SearchTag)

**Key Achievements:**
- Successfully scraped view-source for all 8 API domains using the provided shell script
- Extracted complete field definitions from actual API responses
- Created comprehensive TypeScript interfaces with exact API field names
- Implemented corresponding Zod schemas for runtime validation
- Handled recursive types using `z.lazy()` for Tags and Comments
- Properly handled nullable fields and optional parameters
- Maintained JSON-encoded string fields for normalization in Phase 3

All types mirror exact API field names and include proper pagination metadata. Zod schemas provide runtime validation for all request and response types.

## Next Phase

Phase 3: Client Implementation - Implement concrete client methods for all endpoints with proper error handling and validation.
