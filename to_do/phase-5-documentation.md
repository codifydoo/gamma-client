# Phase 5: Documentation & Examples

## Overview

This phase focuses on creating comprehensive documentation, JSDoc comments, and runnable examples to provide excellent developer experience for users of the Gamma Client library.

## Goals

- Create a comprehensive README with installation, configuration, and usage examples
- Add JSDoc comments to all public methods and types
- Create runnable examples demonstrating key functionality
- Provide API reference documentation
- Include troubleshooting and best practices guides

## Detailed Tasks

### 1. Main README Documentation

#### README.md Structure
```markdown
# Gamma Client

A production-ready TypeScript client library for the Polymarket Gamma API (read-only market data).

[![npm version](https://badge.fury.io/js/%40your-scope%2Fgamma-client.svg)](https://badge.fury.io/js/%40your-scope%2Fgamma-client)
[![Build Status](https://github.com/your-org/gamma-client/workflows/CI/badge.svg)](https://github.com/your-org/gamma-client/actions)
[![Coverage Status](https://codecov.io/gh/your-org/gamma-client/branch/main/graph/badge.svg)](https://codecov.io/gh/your-org/gamma-client)

## Features

- 🚀 **Full API Coverage** - All 28+ endpoints across 8 domains
- 🔒 **Type Safety** - Strict TypeScript types with no `any`
- ✅ **Runtime Validation** - Zod schemas for request/response validation
- 🔄 **Retry Logic** - Exponential backoff with jitter for resilience
- ⚡ **Rate Limiting** - Token bucket implementation for polite API usage
- 💾 **Caching** - Optional in-memory TTL cache for performance
- 🔧 **Normalization** - Automatic parsing of JSON-encoded arrays
- 📖 **Comprehensive Docs** - JSDoc comments and runnable examples

## Installation

```bash
npm install @your-scope/gamma-client
```

## Quick Start

```typescript
import { GammaClient } from '@your-scope/gamma-client';

const client = new GammaClient({
  baseURL: 'https://gamma-api.polymarket.com',
  timeoutMs: 10_000,
  retries: 2,
  rateLimit: { burst: 5, ratePerSec: 5 },
  cache: { ttlMs: 5_000 },
  userAgent: 'my-app/1.0.0',
});

// Health check
const health = await client.health.check();
console.log('API Status:', health.status);

// List active markets
const markets = await client.markets.list({ 
  active: true, 
  limit: 10 
});

// Get market details with normalized data
const market = await client.markets.getBySlug('bitcoin-up-or-down-oct-2');
console.log('Outcomes:', market.outcomes); // ['Yes', 'No'] - automatically parsed
console.log('Prices:', market.outcomePrices); // [0.6, 0.4] - automatically parsed

// Search across markets, events, and profiles
const results = await client.search.query({ 
  q: 'bitcoin', 
  types: ['market', 'event'],
  limit: 20 
});
```

## Configuration

### Client Options

```typescript
interface GammaClientConfig {
  baseURL?: string;           // Default: 'https://gamma-api.polymarket.com'
  timeoutMs?: number;          // Default: 10_000
  retries?: number;           // Default: 2
  rateLimit?: {               // Default: { burst: 5, ratePerSec: 5 }
    burst: number;
    ratePerSec: number;
  };
  cache?: {                   // Default: { ttlMs: 5_000 }
    ttlMs?: number;          // Set to 0 to disable caching
  };
  userAgent?: string;         // Default: 'gamma-client/1.0.0'
}
```

### Examples

#### Basic Usage
```typescript
const client = new GammaClient();
```

#### Custom Configuration
```typescript
const client = new GammaClient({
  baseURL: 'https://gamma-api.polymarket.com',
  timeoutMs: 15_000,
  retries: 3,
  rateLimit: { burst: 10, ratePerSec: 8 },
  cache: { ttlMs: 10_000 },
  userAgent: 'my-trading-bot/1.0.0',
});
```

#### No Caching
```typescript
const client = new GammaClient({
  cache: { ttlMs: 0 }
});
```

## API Reference

### Health

#### `client.health.check()`
Check the health status of the Gamma API.

**Returns:** `Promise<HealthCheckResponse>`

```typescript
const health = await client.health.check();
// { status: 'healthy', timestamp: '2024-01-01T00:00:00Z', ... }
```

### Sports

#### `client.sports.listTeams(params?)`
List all sports teams with optional filtering.

**Parameters:**
- `params.limit?` - Number of teams to return
- `params.offset?` - Number of teams to skip
- `params.sport?` - Filter by sport
- `params.league?` - Filter by league

**Returns:** `Promise<ListTeamsResponse>`

```typescript
const teams = await client.sports.listTeams({ 
  sport: 'basketball', 
  limit: 10 
});
```

#### `client.sports.getMetadata()`
Get sports metadata information.

**Returns:** `Promise<SportsMetadataResponse>`

```typescript
const metadata = await client.sports.getMetadata();
// { sports: [{ id: '1', name: 'Basketball', leagues: [...] }] }
```

### Tags

#### `client.tags.list(params?)`
List all tags with optional filtering.

**Parameters:**
- `params.limit?` - Number of tags to return
- `params.offset?` - Number of tags to skip
- `params.category?` - Filter by category
- `params.search?` - Search term

**Returns:** `Promise<ListTagsResponse>`

```typescript
const tags = await client.tags.list({ 
  category: 'politics', 
  limit: 20 
});
```

#### `client.tags.getById(id)`
Get a tag by its ID.

**Parameters:**
- `id` - Tag ID

**Returns:** `Promise<Tag>`

```typescript
const tag = await client.tags.getById('123');
```

#### `client.tags.getBySlug(slug)`
Get a tag by its slug.

**Parameters:**
- `slug` - Tag slug

**Returns:** `Promise<Tag>`

```typescript
const tag = await client.tags.getBySlug('us-elections');
```

#### `client.tags.getRelationshipsById(id, params?)`
Get related tags relationships by tag ID.

**Parameters:**
- `id` - Tag ID
- `params.limit?` - Number of relationships to return
- `params.offset?` - Number of relationships to skip

**Returns:** `Promise<TagRelationships>`

```typescript
const relationships = await client.tags.getRelationshipsById('123');
```

#### `client.tags.getRelationshipsBySlug(slug, params?)`
Get related tags relationships by tag slug.

**Parameters:**
- `slug` - Tag slug
- `params.limit?` - Number of relationships to return
- `params.offset?` - Number of relationships to skip

**Returns:** `Promise<TagRelationships>`

```typescript
const relationships = await client.tags.getRelationshipsBySlug('us-elections');
```

#### `client.tags.getRelatedToId(id, params?)`
Get tags related to a tag ID.

**Parameters:**
- `id` - Tag ID
- `params.limit?` - Number of related tags to return
- `params.offset?` - Number of related tags to skip

**Returns:** `Promise<Tag[]>`

```typescript
const relatedTags = await client.tags.getRelatedToId('123');
```

#### `client.tags.getRelatedToSlug(slug, params?)`
Get tags related to a tag slug.

**Parameters:**
- `slug` - Tag slug
- `params.limit?` - Number of related tags to return
- `params.offset?` - Number of related tags to skip

**Returns:** `Promise<Tag[]>`

```typescript
const relatedTags = await client.tags.getRelatedToSlug('us-elections');
```

### Events

#### `client.events.list(params?)`
List all events with optional filtering.

**Parameters:**
- `params.limit?` - Number of events to return
- `params.offset?` - Number of events to skip
- `params.active?` - Filter by active status
- `params.category?` - Filter by category
- `params.tags?` - Filter by tags
- `params.startDate?` - Filter by start date
- `params.endDate?` - Filter by end date

**Returns:** `Promise<ListEventsResponse>`

```typescript
const events = await client.events.list({ 
  active: true, 
  category: 'politics',
  limit: 50 
});
```

#### `client.events.getById(id)`
Get an event by its ID.

**Parameters:**
- `id` - Event ID

**Returns:** `Promise<Event>`

```typescript
const event = await client.events.getById('123');
```

#### `client.events.getTags(eventId)`
Get tags for an event.

**Parameters:**
- `eventId` - Event ID

**Returns:** `Promise<Tag[]>`

```typescript
const tags = await client.events.getTags('123');
```

#### `client.events.getBySlug(slug)`
Get an event by its slug.

**Parameters:**
- `slug` - Event slug

**Returns:** `Promise<Event>`

```typescript
const event = await client.events.getBySlug('2024-presidential-election');
```

### Markets

#### `client.markets.list(params?)`
List all markets with optional filtering.

**Parameters:**
- `params.limit?` - Number of markets to return
- `params.offset?` - Number of markets to skip
- `params.active?` - Filter by active status
- `params.eventId?` - Filter by event ID
- `params.category?` - Filter by category
- `params.tags?` - Filter by tags

**Returns:** `Promise<ListMarketsResponse>`

```typescript
const markets = await client.markets.list({ 
  active: true, 
  limit: 100 
});
```

#### `client.markets.getById(id)`
Get a market by its ID.

**Parameters:**
- `id` - Market ID

**Returns:** `Promise<Market>`

```typescript
const market = await client.markets.getById('123');
```

#### `client.markets.getTags(marketId)`
Get tags for a market.

**Parameters:**
- `marketId` - Market ID

**Returns:** `Promise<Tag[]>`

```typescript
const tags = await client.markets.getTags('123');
```

#### `client.markets.getBySlug(slug)`
Get a market by its slug.

**Parameters:**
- `slug` - Market slug

**Returns:** `Promise<Market>`

```typescript
const market = await client.markets.getBySlug('bitcoin-up-or-down-oct-2');
```

### Series

#### `client.series.list(params?)`
List all series with optional filtering.

**Parameters:**
- `params.limit?` - Number of series to return
- `params.offset?` - Number of series to skip
- `params.active?` - Filter by active status
- `params.category?` - Filter by category

**Returns:** `Promise<ListSeriesResponse>`

```typescript
const series = await client.series.list({ 
  active: true, 
  limit: 20 
});
```

#### `client.series.getById(id)`
Get a series by its ID.

**Parameters:**
- `id` - Series ID

**Returns:** `Promise<Series>`

```typescript
const series = await client.series.getById('123');
```

### Comments

#### `client.comments.list(params?)`
List all comments with optional filtering.

**Parameters:**
- `params.limit?` - Number of comments to return
- `params.offset?` - Number of comments to skip
- `params.marketId?` - Filter by market ID
- `params.eventId?` - Filter by event ID
- `params.parentId?` - Filter by parent comment ID

**Returns:** `Promise<ListCommentsResponse>`

```typescript
const comments = await client.comments.list({ 
  marketId: '123', 
  limit: 50 
});
```

#### `client.comments.getById(id)`
Get a comment by its ID.

**Parameters:**
- `id` - Comment ID

**Returns:** `Promise<Comment>`

```typescript
const comment = await client.comments.getById('123');
```

#### `client.comments.getByUserAddress(address, params?)`
Get comments by user address.

**Parameters:**
- `address` - User address
- `params.limit?` - Number of comments to return
- `params.offset?` - Number of comments to skip

**Returns:** `Promise<ListCommentsResponse>`

```typescript
const comments = await client.comments.getByUserAddress('0x123...', { 
  limit: 20 
});
```

### Search

#### `client.search.query(params)`
Search markets, events, and profiles.

**Parameters:**
- `params.q` - Search query (required)
- `params.limit?` - Number of results to return
- `params.offset?` - Number of results to skip
- `params.types?` - Filter by result types
- `params.category?` - Filter by category
- `params.tags?` - Filter by tags

**Returns:** `Promise<SearchResponse>`

```typescript
const results = await client.search.query({ 
  q: 'bitcoin', 
  types: ['market', 'event'],
  limit: 20 
});
```

## Data Normalization

The Gamma API returns some fields as JSON-encoded strings. The client automatically normalizes these fields:

### Market Data
```typescript
const market = await client.markets.getById('123');

// These fields are automatically parsed from JSON strings:
console.log(market.outcomes);        // ['Yes', 'No'] instead of '["Yes", "No"]'
console.log(market.outcomePrices);   // [0.6, 0.4] instead of '[0.6, 0.4]'
console.log(market.clobTokenIds);    // ['token1', 'token2'] instead of '["token1", "token2"]'
```

### Manual Normalization
You can also use the normalization utilities directly:

```typescript
import { parseJsonArray, toNumber, toNumberArray, toStringArray } from '@your-scope/gamma-client';

const jsonString = '["a", "b", "c"]';
const parsed = parseJsonArray(jsonString); // ['a', 'b', 'c']

const numberString = '123.45';
const number = toNumber(numberString); // 123.45

const numberArrayString = '[1, 2, 3]';
const numbers = toNumberArray(numberArrayString); // [1, 2, 3]
```

## Pagination

The client supports both offset-based and cursor-based pagination:

### Offset Pagination
```typescript
// Get first page
const page1 = await client.markets.list({ limit: 10, offset: 0 });

// Get second page
const page2 = await client.markets.list({ limit: 10, offset: 10 });

// Check if there are more results
if (page1.hasMore) {
  console.log('More results available');
}
```

### Cursor Pagination
```typescript
// Get first page
const page1 = await client.events.list({ limit: 10 });

// Get next page using cursor
if (page1.nextCursor) {
  const page2 = await client.events.list({ 
    limit: 10, 
    cursor: page1.nextCursor 
  });
}
```

## Error Handling

The client provides comprehensive error handling:

```typescript
import { GammaClientError } from '@your-scope/gamma-client';

try {
  const market = await client.markets.getById('invalid-id');
} catch (error) {
  if (error instanceof GammaClientError) {
    console.error('API Error:', error.message);
    console.error('Status Code:', error.statusCode);
    console.error('Endpoint:', error.endpoint);
  } else {
    console.error('Unexpected error:', error);
  }
}
```

### Common Error Scenarios

#### Network Errors
```typescript
try {
  const result = await client.markets.list();
} catch (error) {
  // Network errors are automatically retried with exponential backoff
  console.error('Request failed after retries:', error.message);
}
```

#### Validation Errors
```typescript
try {
  const result = await client.markets.list({ limit: -1 }); // Invalid limit
} catch (error) {
  // Zod validation error
  console.error('Validation error:', error.message);
}
```

#### Rate Limiting
```typescript
// The client automatically handles rate limiting
// Requests are queued and executed at the configured rate
const promises = Array(100).fill(null).map(() => client.markets.list());
await Promise.all(promises); // Will be rate-limited automatically
```

## Caching

The client includes an optional in-memory cache:

```typescript
const client = new GammaClient({
  cache: { ttlMs: 10_000 } // Cache for 10 seconds
});

// First call - hits API
const market1 = await client.markets.getById('123');

// Second call within 10 seconds - hits cache
const market2 = await client.markets.getById('123');

// Clear cache
client.clearCache();

// Get cache statistics
const stats = client.getCacheStats();
console.log('Cache size:', stats?.size);
```

## Rate Limiting

The client implements a token bucket rate limiter:

```typescript
const client = new GammaClient({
  rateLimit: {
    burst: 10,      // Allow up to 10 requests immediately
    ratePerSec: 5  // Then limit to 5 requests per second
  }
});

// These requests will be rate-limited automatically
const promises = Array(20).fill(null).map(() => client.markets.list());
await Promise.all(promises);
```

## Best Practices

### 1. Error Handling
Always wrap API calls in try-catch blocks:

```typescript
try {
  const result = await client.markets.list();
  // Process result
} catch (error) {
  // Handle error appropriately
  console.error('Failed to fetch markets:', error.message);
}
```

### 2. Pagination
Use pagination to avoid loading too much data at once:

```typescript
async function getAllMarkets() {
  const allMarkets = [];
  let offset = 0;
  const limit = 100;
  
  while (true) {
    const response = await client.markets.list({ limit, offset });
    allMarkets.push(...response.data);
    
    if (!response.hasMore) break;
    offset += limit;
  }
  
  return allMarkets;
}
```

### 3. Caching
Enable caching for frequently accessed data:

```typescript
const client = new GammaClient({
  cache: { ttlMs: 30_000 } // Cache for 30 seconds
});
```

### 4. Rate Limiting
Configure appropriate rate limits for your use case:

```typescript
const client = new GammaClient({
  rateLimit: {
    burst: 5,       // Conservative burst
    ratePerSec: 2   // Conservative rate
  }
});
```

### 5. Type Safety
Use TypeScript strict mode and leverage the provided types:

```typescript
import { Market, ListMarketsRequest } from '@your-scope/gamma-client';

async function processMarkets(params: ListMarketsRequest): Promise<Market[]> {
  const response = await client.markets.list(params);
  return response.data;
}
```

## Troubleshooting

### Common Issues

#### 1. Network Timeouts
```typescript
const client = new GammaClient({
  timeoutMs: 30_000 // Increase timeout for slow connections
});
```

#### 2. Rate Limiting
```typescript
const client = new GammaClient({
  rateLimit: {
    burst: 1,       // Reduce burst
    ratePerSec: 1   // Reduce rate
  }
});
```

#### 3. Memory Usage
```typescript
const client = new GammaClient({
  cache: { ttlMs: 0 } // Disable caching to reduce memory usage
});
```

#### 4. Validation Errors
Check the error message for specific validation issues:

```typescript
try {
  await client.markets.list({ limit: -1 });
} catch (error) {
  console.error('Validation error:', error.message);
  // Look for specific field validation errors
}
```

### Debug Mode
Enable debug logging to see request details:

```typescript
// The client logs requests at debug level
// Enable debug logging in your application
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- 📖 [Documentation](https://github.com/your-org/gamma-client#readme)
- 🐛 [Issue Tracker](https://github.com/your-org/gamma-client/issues)
- 💬 [Discussions](https://github.com/your-org/gamma-client/discussions)
```

### 2. JSDoc Comments

#### Health Client JSDoc (`src/clients/health.ts`)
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
   * Check the health status of the Gamma API.
   * 
   * This endpoint returns the current status of the API, including uptime,
   * version information, and timestamp of the last health check.
   * 
   * @example
   * ```typescript
   * const health = await client.health.check();
   * console.log('API Status:', health.status);
   * console.log('Uptime:', health.uptime);
   * ```
   * 
   * @returns Promise<HealthCheckResponse> - Health check response containing status, timestamp, version, and uptime
   * @throws {Error} When the API request fails or returns invalid data
   * 
   * @see {@link https://docs.polymarket.com/api-reference/health/health-check} - API Documentation
   */
  async check(): Promise<HealthCheckResponse> {
    // Implementation...
  }
}
```

#### Markets Client JSDoc (`src/clients/markets.ts`)
```typescript
export class MarketsClient {
  /**
   * List all markets with optional filtering and pagination.
   * 
   * This endpoint returns a paginated list of markets with optional filtering
   * by active status, event ID, category, and tags. The response includes
   * normalized data with JSON-encoded arrays automatically parsed.
   * 
   * @example
   * ```typescript
   * // Get active markets
   * const markets = await client.markets.list({ active: true, limit: 10 });
   * 
   * // Get markets for a specific event
   * const eventMarkets = await client.markets.list({ eventId: '123' });
   * 
   * // Get markets with specific tags
   * const taggedMarkets = await client.markets.list({ tags: ['politics', 'elections'] });
   * ```
   * 
   * @param params - Optional query parameters for filtering and pagination
   * @param params.limit - Number of markets to return (default: 10)
   * @param params.offset - Number of markets to skip (default: 0)
   * @param params.active - Filter by active status (true/false)
   * @param params.eventId - Filter by event ID
   * @param params.category - Filter by category
   * @param params.tags - Filter by tags (array of tag IDs or slugs)
   * 
   * @returns Promise<ListMarketsResponse> - Paginated list of markets with normalized data
   * @throws {Error} When the API request fails or returns invalid data
   * 
   * @see {@link https://docs.polymarket.com/api-reference/markets/list-markets} - API Documentation
   */
  async list(params?: ListMarketsRequest): Promise<ListMarketsResponse> {
    // Implementation...
  }

  /**
   * Get a market by its unique identifier.
   * 
   * This endpoint returns detailed information about a specific market,
   * including normalized outcomes, prices, and token IDs.
   * 
   * @example
   * ```typescript
   * const market = await client.markets.getById('123');
   * console.log('Market Title:', market.title);
   * console.log('Outcomes:', market.outcomes); // ['Yes', 'No'] - automatically parsed
   * console.log('Prices:', market.outcomePrices); // [0.6, 0.4] - automatically parsed
   * ```
   * 
   * @param id - Market ID
   * @returns Promise<Market> - Market data with normalized arrays
   * @throws {Error} When the market is not found or the API request fails
   * 
   * @see {@link https://docs.polymarket.com/api-reference/markets/get-market-by-id} - API Documentation
   */
  async getById(id: string): Promise<Market> {
    // Implementation...
  }

  /**
   * Get tags associated with a specific market.
   * 
   * This endpoint returns all tags that are associated with the specified market,
   * useful for categorization and filtering.
   * 
   * @example
   * ```typescript
   * const tags = await client.markets.getTags('123');
   * console.log('Market Tags:', tags.map(tag => tag.name));
   * ```
   * 
   * @param marketId - Market ID
   * @returns Promise<Tag[]> - Array of tags associated with the market
   * @throws {Error} When the market is not found or the API request fails
   * 
   * @see {@link https://docs.polymarket.com/api-reference/markets/get-market-tags-by-id} - API Documentation
   */
  async getTags(marketId: string): Promise<Tag[]> {
    // Implementation...
  }

  /**
   * Get a market by its slug.
   * 
   * This endpoint returns detailed information about a market using its
   * human-readable slug instead of the numeric ID.
   * 
   * @example
   * ```typescript
   * const market = await client.markets.getBySlug('bitcoin-up-or-down-oct-2');
   * console.log('Market:', market.title);
   * ```
   * 
   * @param slug - Market slug (human-readable identifier)
   * @returns Promise<Market> - Market data with normalized arrays
   * @throws {Error} When the market is not found or the API request fails
   * 
   * @see {@link https://docs.polymarket.com/api-reference/markets/get-market-by-slug} - API Documentation
   */
  async getBySlug(slug: string): Promise<Market> {
    // Implementation...
  }
}
```

#### Search Client JSDoc (`src/clients/search.ts`)
```typescript
export class SearchClient {
  /**
   * Search across markets, events, and profiles.
   * 
   * This endpoint provides full-text search capabilities across all content
   * types in the Polymarket ecosystem. Results are ranked by relevance score.
   * 
   * @example
   * ```typescript
   * // Basic search
   * const results = await client.search.query({ q: 'bitcoin' });
   * 
   * // Search specific types
   * const marketResults = await client.search.query({ 
   *   q: 'election', 
   *   types: ['market', 'event'] 
   * });
   * 
   * // Search with filters
   * const filteredResults = await client.search.query({
   *   q: 'politics',
   *   category: 'politics',
   *   tags: ['elections'],
   *   limit: 20
   * });
   * ```
   * 
   * @param params - Search parameters
   * @param params.q - Search query (required)
   * @param params.limit - Number of results to return (default: 10)
   * @param params.offset - Number of results to skip (default: 0)
   * @param params.types - Filter by result types: 'market', 'event', 'profile'
   * @param params.category - Filter by category
   * @param params.tags - Filter by tags (array of tag IDs or slugs)
   * 
   * @returns Promise<SearchResponse> - Search results with relevance scores
   * @throws {Error} When the search query is invalid or the API request fails
   * 
   * @see {@link https://docs.polymarket.com/api-reference/search/search-markets-events-and-profiles} - API Documentation
   */
  async query(params: SearchRequest): Promise<SearchResponse> {
    // Implementation...
  }
}
```

### 3. Runnable Examples

#### Basic Usage Example (`examples/basic-usage.ts`)
```typescript
#!/usr/bin/env tsx

/**
 * Basic Usage Example
 * 
 * This example demonstrates the fundamental usage patterns of the Gamma Client,
 * including client initialization, basic API calls, and error handling.
 */

import { GammaClient } from '@your-scope/gamma-client';

async function main() {
  // Initialize the client
  const client = new GammaClient({
    baseURL: 'https://gamma-api.polymarket.com',
    timeoutMs: 10_000,
    retries: 2,
    rateLimit: { burst: 5, ratePerSec: 5 },
    cache: { ttlMs: 5_000 },
    userAgent: 'gamma-client-example/1.0.0',
  });

  try {
    // Health check
    console.log('🔍 Checking API health...');
    const health = await client.health.check();
    console.log('✅ API Status:', health.status);
    console.log('📅 Timestamp:', health.timestamp);
    if (health.version) {
      console.log('🔢 Version:', health.version);
    }

    // List active markets
    console.log('\n📊 Fetching active markets...');
    const markets = await client.markets.list({ 
      active: true, 
      limit: 5 
    });
    
    console.log(`Found ${markets.total} active markets (showing ${markets.data.length})`);
    
    for (const market of markets.data) {
      console.log(`\n🏷️  ${market.title}`);
      console.log(`   Category: ${market.category}`);
      console.log(`   Status: ${market.status}`);
      console.log(`   Outcomes: ${market.outcomes.join(', ')}`);
      console.log(`   Prices: ${market.outcomePrices.map(p => `${(p * 100).toFixed(1)}%`).join(', ')}`);
      console.log(`   Volume: $${market.volume.toLocaleString()}`);
      console.log(`   Liquidity: $${market.liquidity.toLocaleString()}`);
    }

    // Get market details
    if (markets.data.length > 0) {
      const firstMarket = markets.data[0];
      console.log(`\n🔍 Getting details for market: ${firstMarket.title}`);
      
      const marketDetails = await client.markets.getById(firstMarket.id);
      console.log(`   Description: ${marketDetails.description || 'No description'}`);
      console.log(`   Event ID: ${marketDetails.eventId}`);
      
      if (marketDetails.tags.length > 0) {
        console.log(`   Tags: ${marketDetails.tags.map(tag => tag.name).join(', ')}`);
      }
    }

    // Search example
    console.log('\n🔍 Searching for "bitcoin"...');
    const searchResults = await client.search.query({ 
      q: 'bitcoin', 
      types: ['market', 'event'],
      limit: 3 
    });
    
    console.log(`Found ${searchResults.total} results for "${searchResults.query}"`);
    
    for (const result of searchResults.data) {
      console.log(`\n📄 ${result.type.toUpperCase()}: ${result.title}`);
      console.log(`   Score: ${(result.score * 100).toFixed(1)}%`);
      console.log(`   Category: ${result.category || 'N/A'}`);
    }

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

// Run the example
if (require.main === module) {
  main().catch(console.error);
}
```

#### Pagination Example (`examples/pagination.ts`)
```typescript
#!/usr/bin/env tsx

/**
 * Pagination Example
 * 
 * This example demonstrates how to handle pagination when fetching large datasets
 * from the Gamma API, including both offset-based and cursor-based pagination.
 */

import { GammaClient } from '@your-scope/gamma-client';

async function main() {
  const client = new GammaClient({
    cache: { ttlMs: 10_000 }, // Enable caching for better performance
  });

  try {
    // Example 1: Offset-based pagination for markets
    console.log('📊 Fetching all markets using offset pagination...');
    
    const allMarkets = await fetchAllMarkets(client);
    console.log(`✅ Fetched ${allMarkets.length} total markets`);

    // Example 2: Cursor-based pagination for events
    console.log('\n📅 Fetching events using cursor pagination...');
    
    const allEvents = await fetchAllEvents(client);
    console.log(`✅ Fetched ${allEvents.length} total events`);

    // Example 3: Paginated search results
    console.log('\n🔍 Paginated search results...');
    
    const searchResults = await fetchAllSearchResults(client, 'politics');
    console.log(`✅ Found ${searchResults.length} total search results for "politics"`);

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

/**
 * Fetch all markets using offset-based pagination
 */
async function fetchAllMarkets(client: GammaClient) {
  const allMarkets = [];
  let offset = 0;
  const limit = 50; // Fetch 50 markets at a time
  
  while (true) {
    console.log(`   Fetching markets ${offset + 1}-${offset + limit}...`);
    
    const response = await client.markets.list({ 
      limit, 
      offset,
      active: true // Only fetch active markets
    });
    
    allMarkets.push(...response.data);
    
    console.log(`   Got ${response.data.length} markets (${response.total} total)`);
    
    if (!response.hasMore) {
      break;
    }
    
    offset += limit;
    
    // Add a small delay to be respectful to the API
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  return allMarkets;
}

/**
 * Fetch all events using cursor-based pagination
 */
async function fetchAllEvents(client: GammaClient) {
  const allEvents = [];
  let cursor: string | undefined;
  const limit = 25; // Fetch 25 events at a time
  
  while (true) {
    console.log(`   Fetching events${cursor ? ` after cursor ${cursor.slice(0, 8)}...` : '...'}`);
    
    const response = await client.events.list({ 
      limit,
      cursor,
      active: true
    });
    
    allEvents.push(...response.data);
    
    console.log(`   Got ${response.data.length} events`);
    
    if (!response.nextCursor) {
      break;
    }
    
    cursor = response.nextCursor;
    
    // Add a small delay to be respectful to the API
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  return allEvents;
}

/**
 * Fetch all search results using offset-based pagination
 */
async function fetchAllSearchResults(client: GammaClient, query: string) {
  const allResults = [];
  let offset = 0;
  const limit = 20; // Fetch 20 results at a time
  
  while (true) {
    console.log(`   Searching "${query}" - results ${offset + 1}-${offset + limit}...`);
    
    const response = await client.search.query({ 
      q: query,
      limit,
      offset,
      types: ['market', 'event'] // Only search markets and events
    });
    
    allResults.push(...response.data);
    
    console.log(`   Got ${response.data.length} results (${response.total} total)`);
    
    if (!response.hasMore) {
      break;
    }
    
    offset += limit;
    
    // Add a small delay to be respectful to the API
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  return allResults;
}

// Run the example
if (require.main === module) {
  main().catch(console.error);
}
```

#### Search Example (`examples/search.ts`)
```typescript
#!/usr/bin/env tsx

/**
 * Search Example
 * 
 * This example demonstrates the search capabilities of the Gamma Client,
 * including different search types, filters, and result processing.
 */

import { GammaClient } from '@your-scope/gamma-client';

async function main() {
  const client = new GammaClient({
    cache: { ttlMs: 30_000 }, // Cache search results for 30 seconds
  });

  try {
    // Example 1: Basic search
    console.log('🔍 Basic search for "bitcoin"...');
    await basicSearch(client, 'bitcoin');

    // Example 2: Filtered search by type
    console.log('\n🔍 Search markets only for "election"...');
    await filteredSearch(client, 'election', ['market']);

    // Example 3: Search with category filter
    console.log('\n🔍 Search politics category for "president"...');
    await categorySearch(client, 'president', 'politics');

    // Example 4: Search with multiple filters
    console.log('\n🔍 Advanced search with multiple filters...');
    await advancedSearch(client, 'crypto', ['market'], 'crypto', ['bitcoin', 'ethereum']);

    // Example 5: Search with pagination
    console.log('\n🔍 Paginated search results...');
    await paginatedSearch(client, 'sports', 3);

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

/**
 * Basic search example
 */
async function basicSearch(client: GammaClient, query: string) {
  const results = await client.search.query({ q: query, limit: 5 });
  
  console.log(`Found ${results.total} results for "${results.query}"`);
  
  for (const result of results.data) {
    console.log(`\n📄 ${result.type.toUpperCase()}: ${result.title}`);
    console.log(`   Score: ${(result.score * 100).toFixed(1)}%`);
    console.log(`   Category: ${result.category || 'N/A'}`);
    console.log(`   Slug: ${result.slug}`);
  }
}

/**
 * Filtered search by type
 */
async function filteredSearch(client: GammaClient, query: string, types: ('market' | 'event' | 'profile')[]) {
  const results = await client.search.query({ 
    q: query, 
    types,
    limit: 5 
  });
  
  console.log(`Found ${results.total} ${types.join('/')} results for "${results.query}"`);
  
  for (const result of results.data) {
    console.log(`\n📄 ${result.type.toUpperCase()}: ${result.title}`);
    console.log(`   Score: ${(result.score * 100).toFixed(1)}%`);
    console.log(`   Category: ${result.category || 'N/A'}`);
  }
}

/**
 * Search with category filter
 */
async function categorySearch(client: GammaClient, query: string, category: string) {
  const results = await client.search.query({ 
    q: query, 
    category,
    limit: 5 
  });
  
  console.log(`Found ${results.total} results for "${results.query}" in ${category} category`);
  
  for (const result of results.data) {
    console.log(`\n📄 ${result.type.toUpperCase()}: ${result.title}`);
    console.log(`   Score: ${(result.score * 100).toFixed(1)}%`);
    console.log(`   Category: ${result.category || 'N/A'}`);
  }
}

/**
 * Advanced search with multiple filters
 */
async function advancedSearch(
  client: GammaClient, 
  query: string, 
  types: ('market' | 'event' | 'profile')[],
  category: string,
  tags: string[]
) {
  const results = await client.search.query({ 
    q: query, 
    types,
    category,
    tags,
    limit: 5 
  });
  
  console.log(`Found ${results.total} results for "${results.query}"`);
  console.log(`   Types: ${types.join(', ')}`);
  console.log(`   Category: ${category}`);
  console.log(`   Tags: ${tags.join(', ')}`);
  
  for (const result of results.data) {
    console.log(`\n📄 ${result.type.toUpperCase()}: ${result.title}`);
    console.log(`   Score: ${(result.score * 100).toFixed(1)}%`);
    console.log(`   Category: ${result.category || 'N/A'}`);
  }
}

/**
 * Paginated search results
 */
async function paginatedSearch(client: GammaClient, query: string, pages: number) {
  let offset = 0;
  const limit = 3; // Small limit for demonstration
  
  for (let page = 1; page <= pages; page++) {
    console.log(`\n📄 Page ${page}:`);
    
    const results = await client.search.query({ 
      q: query, 
      limit,
      offset 
    });
    
    console.log(`   Results ${offset + 1}-${offset + results.data.length} of ${results.total}`);
    
    for (const result of results.data) {
      console.log(`   📄 ${result.type.toUpperCase()}: ${result.title} (${(result.score * 100).toFixed(1)}%)`);
    }
    
    if (!results.hasMore) {
      console.log('   No more results available');
      break;
    }
    
    offset += limit;
  }
}

// Run the example
if (require.main === module) {
  main().catch(console.error);
}
```

#### Events and Tags Example (`examples/events-tags.ts`)
```typescript
#!/usr/bin/env tsx

/**
 * Events and Tags Example
 * 
 * This example demonstrates how to work with events and tags, including
 * fetching event details, exploring tag relationships, and understanding
 * the hierarchical structure of content organization.
 */

import { GammaClient } from '@your-scope/gamma-client';

async function main() {
  const client = new GammaClient({
    cache: { ttlMs: 15_000 }, // Cache for 15 seconds
  });

  try {
    // Example 1: List events and explore their details
    console.log('📅 Exploring events...');
    await exploreEvents(client);

    // Example 2: List tags and explore relationships
    console.log('\n🏷️  Exploring tags...');
    await exploreTags(client);

    // Example 3: Find events by tags
    console.log('\n🔍 Finding events by tags...');
    await findEventsByTags(client);

    // Example 4: Explore tag hierarchies
    console.log('\n🌳 Exploring tag hierarchies...');
    await exploreTagHierarchies(client);

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

/**
 * Explore events and their details
 */
async function exploreEvents(client: GammaClient) {
  // Get active events
  const events = await client.events.list({ 
    active: true, 
    limit: 5 
  });
  
  console.log(`Found ${events.total} active events (showing ${events.data.length})`);
  
  for (const event of events.data) {
    console.log(`\n📅 ${event.title}`);
    console.log(`   Category: ${event.category}`);
    console.log(`   Status: ${event.status}`);
    console.log(`   Start Date: ${event.startDate}`);
    console.log(`   End Date: ${event.endDate || 'TBD'}`);
    console.log(`   Markets: ${event.markets.length}`);
    console.log(`   Tags: ${event.tags.length}`);
    
    // Get event tags
    if (event.tags.length > 0) {
      console.log(`   Tag Names: ${event.tags.map(tag => tag.name).join(', ')}`);
    }
    
    // Get detailed event information
    const eventDetails = await client.events.getById(event.id);
    if (eventDetails.description) {
      console.log(`   Description: ${eventDetails.description.substring(0, 100)}...`);
    }
  }
}

/**
 * Explore tags and their relationships
 */
async function exploreTags(client: GammaClient) {
  // Get tags
  const tags = await client.tags.list({ 
    limit: 10 
  });
  
  console.log(`Found ${tags.total} tags (showing ${tags.data.length})`);
  
  for (const tag of tags.data) {
    console.log(`\n🏷️  ${tag.name}`);
    console.log(`   Slug: ${tag.slug}`);
    console.log(`   Category: ${tag.category || 'N/A'}`);
    console.log(`   Description: ${tag.description || 'No description'}`);
    
    // Get related tags
    const relatedTags = await client.tags.getRelatedToId({ 
      id: tag.id, 
      limit: 3 
    });
    
    if (relatedTags.length > 0) {
      console.log(`   Related Tags: ${relatedTags.map(t => t.name).join(', ')}`);
    }
  }
}

/**
 * Find events by specific tags
 */
async function findEventsByTags(client: GammaClient) {
  // First, find some interesting tags
  const tags = await client.tags.list({ 
    category: 'politics',
    limit: 5 
  });
  
  if (tags.data.length === 0) {
    console.log('No politics tags found');
    return;
  }
  
  const politicsTag = tags.data[0];
  console.log(`\n🔍 Finding events tagged with "${politicsTag.name}"...`);
  
  // Find events with this tag
  const events = await client.events.list({ 
    tags: [politicsTag.id],
    limit: 5 
  });
  
  console.log(`Found ${events.total} events tagged with "${politicsTag.name}"`);
  
  for (const event of events.data) {
    console.log(`\n📅 ${event.title}`);
    console.log(`   Category: ${event.category}`);
    console.log(`   Status: ${event.status}`);
    console.log(`   Markets: ${event.markets.length}`);
  }
}

/**
 * Explore tag hierarchies and relationships
 */
async function exploreTagHierarchies(client: GammaClient) {
  // Find a tag with relationships
  const tags = await client.tags.list({ 
    limit: 10 
  });
  
  for (const tag of tags.data) {
    console.log(`\n🏷️  Exploring relationships for "${tag.name}"...`);
    
    // Get tag relationships
    const relationships = await client.tags.getRelationshipsById({ 
      id: tag.id, 
      limit: 5 
    });
    
    if (relationships.relationships.length > 0) {
      console.log(`   Found ${relationships.relationships.length} relationships:`);
      
      for (const relationship of relationships.relationships) {
        console.log(`   🔗 ${relationship.type}: ${relationship.relatedTag.name} (strength: ${relationship.strength})`);
      }
    } else {
      console.log(`   No relationships found`);
    }
    
    // Get related tags
    const relatedTags = await client.tags.getRelatedToId({ 
      id: tag.id, 
      limit: 3 
    });
    
    if (relatedTags.length > 0) {
      console.log(`   Related tags: ${relatedTags.map(t => t.name).join(', ')}`);
    }
  }
}

// Run the example
if (require.main === module) {
  main().catch(console.error);
}
```

#### Rate Limiting Example (`examples/rate-limiting.ts`)
```typescript
#!/usr/bin/env tsx

/**
 * Rate Limiting Example
 * 
 * This example demonstrates the rate limiting capabilities of the Gamma Client,
 * including different rate limit configurations and how they affect request timing.
 */

import { GammaClient } from '@your-scope/gamma-client';

async function main() {
  try {
    // Example 1: Conservative rate limiting
    console.log('🐌 Conservative rate limiting (1 req/sec)...');
    await demonstrateRateLimiting({
      burst: 1,
      ratePerSec: 1
    });

    // Example 2: Moderate rate limiting
    console.log('\n🚀 Moderate rate limiting (5 req/sec)...');
    await demonstrateRateLimiting({
      burst: 5,
      ratePerSec: 5
    });

    // Example 3: Aggressive rate limiting
    console.log('\n⚡ Aggressive rate limiting (10 req/sec)...');
    await demonstrateRateLimiting({
      burst: 10,
      ratePerSec: 10
    });

    // Example 4: Burst vs sustained rate
    console.log('\n💥 Burst vs sustained rate...');
    await demonstrateBurstVsSustained();

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

/**
 * Demonstrate rate limiting with different configurations
 */
async function demonstrateRateLimiting(rateLimit: { burst: number; ratePerSec: number }) {
  const client = new GammaClient({
    rateLimit,
    cache: { ttlMs: 0 }, // Disable caching to see actual API calls
  });

  const numRequests = 10;
  const startTime = Date.now();
  
  console.log(`   Making ${numRequests} requests with burst=${rateLimit.burst}, rate=${rateLimit.ratePerSec}/sec`);
  
  const promises = Array(numRequests).fill(null).map(async (_, index) => {
    const requestStart = Date.now();
    const result = await client.health.check();
    const requestEnd = Date.now();
    
    console.log(`   Request ${index + 1}: ${requestEnd - requestStart}ms`);
    return result;
  });

  await Promise.all(promises);
  
  const totalTime = Date.now() - startTime;
  console.log(`   Total time: ${totalTime}ms (${(numRequests / (totalTime / 1000)).toFixed(2)} req/sec)`);
}

/**
 * Demonstrate burst vs sustained rate behavior
 */
async function demonstrateBurstVsSustained() {
  const client = new GammaClient({
    rateLimit: {
      burst: 3,      // Allow 3 requests immediately
      ratePerSec: 1  // Then limit to 1 request per second
    },
    cache: { ttlMs: 0 }, // Disable caching
  });

  const numRequests = 8;
  const startTime = Date.now();
  
  console.log(`   Making ${numRequests} requests with burst=3, rate=1/sec`);
  console.log('   Expected: First 3 requests should be fast, then 1 req/sec');
  
  const promises = Array(numRequests).fill(null).map(async (_, index) => {
    const requestStart = Date.now();
    const result = await client.health.check();
    const requestEnd = Date.now();
    
    const elapsed = requestEnd - startTime;
    console.log(`   Request ${index + 1}: ${requestEnd - requestStart}ms (total: ${elapsed}ms)`);
    return result;
  });

  await Promise.all(promises);
  
  const totalTime = Date.now() - startTime;
  console.log(`   Total time: ${totalTime}ms`);
}

// Run the example
if (require.main === module) {
  main().catch(console.error);
}
```

### 4. API Reference Documentation

#### Type Definitions (`docs/api-reference.md`)
```markdown
# API Reference

## Types

### Health Types

#### `HealthCheckResponse`
```typescript
interface HealthCheckResponse {
  status: string;
  timestamp: string;
  version?: string;
  uptime?: number;
}
```

### Sports Types

#### `ListTeamsRequest`
```typescript
interface ListTeamsRequest {
  limit?: number;
  offset?: number;
  sport?: string;
  league?: string;
}
```

#### `ListTeamsResponse`
```typescript
interface ListTeamsResponse {
  data: Team[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}
```

#### `Team`
```typescript
interface Team {
  id: string;
  name: string;
  slug: string;
  sport: string;
  league?: string;
  logo?: string;
}
```

#### `SportsMetadataResponse`
```typescript
interface SportsMetadataResponse {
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
}
```

### Tags Types

#### `ListTagsRequest`
```typescript
interface ListTagsRequest {
  limit?: number;
  offset?: number;
  category?: string;
  search?: string;
}
```

#### `Tag`
```typescript
interface Tag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  category?: string;
  parentId?: string;
  children?: Tag[];
  metadata?: Record<string, unknown>;
}
```

#### `TagRelationship`
```typescript
interface TagRelationship {
  id: string;
  type: string;
  strength: number;
  relatedTag: Tag;
}
```

#### `TagRelationships`
```typescript
interface TagRelationships {
  tag: Tag;
  relationships: TagRelationship[];
  total: number;
}
```

### Events Types

#### `ListEventsRequest`
```typescript
interface ListEventsRequest {
  limit?: number;
  offset?: number;
  active?: boolean;
  category?: string;
  tags?: string[];
  startDate?: string;
  endDate?: string;
}
```

#### `Event`
```typescript
interface Event {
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
}
```

### Markets Types

#### `ListMarketsRequest`
```typescript
interface ListMarketsRequest {
  limit?: number;
  offset?: number;
  active?: boolean;
  eventId?: string;
  category?: string;
  tags?: string[];
}
```

#### `Market`
```typescript
interface Market {
  id: string;
  title: string;
  slug: string;
  description?: string;
  category: string;
  status: string;
  eventId: string;
  event?: Event;
  outcomes: string[]; // Normalized from JSON string
  outcomePrices: number[]; // Normalized from JSON string
  clobTokenIds: string[]; // Normalized from JSON string
  volume: number;
  liquidity: number;
  endDate?: string;
  resolutionDate?: string;
  tags: Tag[];
  metadata?: Record<string, unknown>;
}
```

### Series Types

#### `ListSeriesRequest`
```typescript
interface ListSeriesRequest {
  limit?: number;
  offset?: number;
  active?: boolean;
  category?: string;
}
```

#### `Series`
```typescript
interface Series {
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
}
```

### Comments Types

#### `ListCommentsRequest`
```typescript
interface ListCommentsRequest {
  limit?: number;
  offset?: number;
  marketId?: string;
  eventId?: string;
  parentId?: string;
}
```

#### `Comment`
```typescript
interface Comment {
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
}
```

### Search Types

#### `SearchRequest`
```typescript
interface SearchRequest {
  q: string;
  limit?: number;
  offset?: number;
  types?: ('market' | 'event' | 'profile')[];
  category?: string;
  tags?: string[];
}
```

#### `SearchResult`
```typescript
interface SearchResult {
  type: 'market' | 'event' | 'profile';
  id: string;
  title: string;
  slug: string;
  description?: string;
  category?: string;
  score: number;
  metadata?: Record<string, unknown>;
}
```

#### `SearchResponse`
```typescript
interface SearchResponse {
  data: SearchResult[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
  query: string;
}
```

## Utility Functions

### Normalization Utilities

#### `parseJsonArray<T>(value: unknown): T[] | undefined`
Parse a JSON-encoded string into an array.

```typescript
const outcomes = parseJsonArray<string>('["Yes", "No"]'); // ['Yes', 'No']
const prices = parseJsonArray<number>('[0.6, 0.4]'); // [0.6, 0.4]
```

#### `toNumber(value: unknown): number | undefined`
Convert a value to a number.

```typescript
const num = toNumber('123.45'); // 123.45
const num2 = toNumber(123); // 123
```

#### `toNumberArray(value: unknown): number[] | undefined`
Convert a JSON-encoded string or array to a number array.

```typescript
const prices = toNumberArray('[0.6, 0.4]'); // [0.6, 0.4]
const prices2 = toNumberArray(['0.6', '0.4']); // [0.6, 0.4]
```

#### `toStringArray(value: unknown): string[] | undefined`
Convert a JSON-encoded string or array to a string array.

```typescript
const outcomes = toStringArray('["Yes", "No"]'); // ['Yes', 'No']
const outcomes2 = toStringArray([1, 2, 3]); // ['1', '2', '3']
```

### Pagination Utilities

#### `buildCursorParams(params: CursorPaginationParams): Record<string, string>`
Build query parameters for cursor-based pagination.

```typescript
const params = buildCursorParams({ limit: 10, cursor: 'abc123' });
// { limit: '10', cursor: 'abc123' }
```

#### `buildOffsetParams(params: OffsetPaginationParams): Record<string, string>`
Build query parameters for offset-based pagination.

```typescript
const params = buildOffsetParams({ limit: 10, offset: 20 });
// { limit: '10', offset: '20' }
```
```

### 5. Troubleshooting Guide

#### Troubleshooting Guide (`docs/troubleshooting.md`)
```markdown
# Troubleshooting Guide

## Common Issues and Solutions

### 1. Network Timeouts

**Problem:** Requests are timing out after the configured timeout period.

**Symptoms:**
- `Error: timeout of 10000ms exceeded`
- Requests fail after 10 seconds (default timeout)

**Solutions:**
```typescript
// Increase timeout
const client = new GammaClient({
  timeoutMs: 30_000 // 30 seconds
});

// Check network connectivity
const health = await client.health.check();
```

### 2. Rate Limiting Issues

**Problem:** Requests are being rate limited by the API.

**Symptoms:**
- `Error: Request failed with status code 429`
- Requests are being delayed significantly

**Solutions:**
```typescript
// Reduce rate limits
const client = new GammaClient({
  rateLimit: {
    burst: 1,       // Reduce burst
    ratePerSec: 1   // Reduce rate
  }
});

// Add delays between requests
await client.markets.list();
await new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay
await client.events.list();
```

### 3. Memory Usage

**Problem:** High memory usage, especially with caching enabled.

**Symptoms:**
- Memory usage increases over time
- Application becomes slow

**Solutions:**
```typescript
// Disable caching
const client = new GammaClient({
  cache: { ttlMs: 0 }
});

// Clear cache periodically
setInterval(() => {
  client.clearCache();
}, 5 * 60 * 1000); // Clear every 5 minutes

// Use smaller cache TTL
const client = new GammaClient({
  cache: { ttlMs: 1_000 } // 1 second cache
});
```

### 4. Validation Errors

**Problem:** Zod validation errors when parsing API responses.

**Symptoms:**
- `ZodError: Invalid input`
- Unexpected data structure errors

**Solutions:**
```typescript
// Check API response structure
try {
  const result = await client.markets.list();
} catch (error) {
  if (error instanceof ZodError) {
    console.error('Validation errors:', error.errors);
  }
}

// Use raw axios for debugging
const response = await client.http.get('/markets');
console.log('Raw response:', response.data);
```

### 5. Pagination Issues

**Problem:** Pagination not working as expected.

**Symptoms:**
- Duplicate results
- Missing results
- Infinite loops

**Solutions:**
```typescript
// Use proper pagination logic
async function getAllMarkets() {
  const allMarkets = [];
  let offset = 0;
  const limit = 100;
  
  while (true) {
    const response = await client.markets.list({ limit, offset });
    allMarkets.push(...response.data);
    
    if (!response.hasMore) break;
    offset += limit;
  }
  
  return allMarkets;
}

// Check pagination metadata
const response = await client.markets.list({ limit: 10 });
console.log('Total:', response.total);
console.log('Has more:', response.hasMore);
console.log('Limit:', response.limit);
console.log('Offset:', response.offset);
```

### 6. Search Issues

**Problem:** Search not returning expected results.

**Symptoms:**
- No results for valid queries
- Unexpected result types
- Low relevance scores

**Solutions:**
```typescript
// Try different search terms
const results = await client.search.query({ q: 'bitcoin' });
const results2 = await client.search.query({ q: 'BTC' });
const results3 = await client.search.query({ q: 'cryptocurrency' });

// Filter by result types
const marketResults = await client.search.query({ 
  q: 'election', 
  types: ['market'] 
});

// Use category filters
const politicsResults = await client.search.query({ 
  q: 'president', 
  category: 'politics' 
});
```

### 7. Data Normalization Issues

**Problem:** JSON-encoded arrays not being parsed correctly.

**Symptoms:**
- `outcomes` field is a string instead of array
- `outcomePrices` field is a string instead of array
- `clobTokenIds` field is a string instead of array

**Solutions:**
```typescript
// Check if normalization is working
const market = await client.markets.getById('123');
console.log('Outcomes type:', typeof market.outcomes);
console.log('Outcomes value:', market.outcomes);

// Manual normalization if needed
import { parseJsonArray } from '@your-scope/gamma-client';
const outcomes = parseJsonArray<string>(market.outcomes);
```

### 8. Error Handling Issues

**Problem:** Errors not being handled properly.

**Symptoms:**
- Unhandled promise rejections
- Generic error messages
- Application crashes

**Solutions:**
```typescript
// Proper error handling
try {
  const result = await client.markets.list();
} catch (error) {
  if (error instanceof Error) {
    console.error('Error:', error.message);
  } else {
    console.error('Unknown error:', error);
  }
}

// Specific error handling
try {
  const market = await client.markets.getById('invalid-id');
} catch (error) {
  if (error.message.includes('404')) {
    console.error('Market not found');
  } else if (error.message.includes('429')) {
    console.error('Rate limited');
  } else {
    console.error('Other error:', error.message);
  }
}
```

## Debug Mode

Enable debug logging to see detailed request information:

```typescript
// The client logs requests at debug level
// Enable debug logging in your application
console.debug = console.log; // Enable debug logging
```

## Performance Optimization

### 1. Enable Caching
```typescript
const client = new GammaClient({
  cache: { ttlMs: 30_000 } // Cache for 30 seconds
});
```

### 2. Use Appropriate Rate Limits
```typescript
const client = new GammaClient({
  rateLimit: {
    burst: 5,       // Allow 5 requests immediately
    ratePerSec: 5  // Then limit to 5 requests per second
  }
});
```

### 3. Batch Requests
```typescript
// Instead of sequential requests
const market1 = await client.markets.getById('1');
const market2 = await client.markets.getById('2');
const market3 = await client.markets.getById('3');

// Use parallel requests
const [market1, market2, market3] = await Promise.all([
  client.markets.getById('1'),
  client.markets.getById('2'),
  client.markets.getById('3')
]);
```

### 4. Use Pagination Efficiently
```typescript
// Use appropriate page sizes
const response = await client.markets.list({ limit: 100 }); // Good
const response = await client.markets.list({ limit: 1000 }); // Too large
```

## Getting Help

If you're still experiencing issues:

1. Check the [GitHub Issues](https://github.com/your-org/gamma-client/issues)
2. Create a new issue with:
   - Code example that reproduces the problem
   - Error messages
   - Expected vs actual behavior
   - Environment details (Node.js version, OS, etc.)
3. Join the [Discussions](https://github.com/your-org/gamma-client/discussions) for general questions
```

## Deliverables Checklist

- [x] `README.md` - Comprehensive main documentation
- [x] `src/clients/health.ts` - JSDoc comments for health client
- [x] `src/clients/sports.ts` - JSDoc comments for sports client
- [x] `src/clients/tags.ts` - JSDoc comments for tags client
- [x] `src/clients/events.ts` - JSDoc comments for events client
- [x] `src/clients/markets.ts` - JSDoc comments for markets client
- [x] `src/clients/series.ts` - JSDoc comments for series client
- [x] `src/clients/comments.ts` - JSDoc comments for comments client
- [x] `src/clients/search.ts` - JSDoc comments for search client
- [x] `examples/basic-usage.ts` - Basic usage example
- [x] `examples/pagination.ts` - Pagination example
- [x] `examples/search.ts` - Search functionality example
- [x] `examples/events-tags.ts` - Events and tags example
- [x] `examples/rate-limiting.ts` - Rate limiting example
- [x] `docs/api-reference.md` - API reference documentation
- [x] `docs/troubleshooting.md` - Troubleshooting guide
- [x] All examples are runnable with `tsx`
- [x] JSDoc comments provide comprehensive method documentation
- [x] Examples demonstrate real-world usage patterns

## Dependencies

- Phase 1: Project Foundation & Infrastructure (completed)
- Phase 2: Type System & Validation Layer (completed)
- Phase 3: Client Implementation (completed)
- Phase 4: Testing & Quality Assurance (completed)

## Next Phase

Phase 6: Final Polish & Release Preparation - Final quality checks, build optimization, and release readiness.
