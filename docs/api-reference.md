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
