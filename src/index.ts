// Main client
export { DEFAULT_CONFIG, GammaClient, type GammaClientConfig } from './GammaClient.js';

// Client implementations
export { CommentsClient } from './clients/comments.js';
export { EventsClient } from './clients/events.js';
export { HealthClient } from './clients/health.js';
export { MarketsClient } from './clients/markets.js';
export { SearchClient } from './clients/search.js';
export { SeriesClient } from './clients/series.js';
export { SportsClient } from './clients/sports.js';
export { TagsClient } from './clients/tags.js';

// Core infrastructure exports
export * from './core/cache.js';
export * from './core/ratelimit.js';
export * from './core/retry.js';
export * from './http/axios.js';
export * from './util/normalize.js';
export * from './util/pagination.js';

// Common shared types and schemas (export these first, before domain-specific types)
export * from './types/common.js';
export * from './z/common.js';

// TypeScript types for all API domains
// Note: These export domain-specific types; common types are above
export * from './types/health.js';
export * from './types/sports.js';
export * from './types/tags.js';
export * from './types/events.js';
export * from './types/markets.js';
export * from './types/series.js';
export * from './types/comments.js';
export * from './types/search.js';

// Zod schemas for all API domains
// Note: These export domain-specific schemas; common schemas are above
export * from './z/health.js';
export * from './z/sports.js';
export * from './z/tags.js';
export * from './z/events.js';
export * from './z/markets.js';
export * from './z/series.js';
export * from './z/comments.js';
export * from './z/search.js';
