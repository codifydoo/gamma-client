# Gamma Client

A production-ready TypeScript client library for the Polymarket Gamma API (read-only market data).

## Features

- **100% TypeScript** with strict type checking
- **Zod validation** for request/response schemas
- **Robust HTTP client** with automatic retries and rate limiting
- **In-memory caching** with TTL support
- **Pagination helpers** for cursor and offset-based pagination
- **Normalization utilities** for JSON-encoded arrays and number coercion

## Installation

```bash
npm install @codifydoo/gamma-client
```

## Usage

```typescript
import { GammaClient } from "@codifydoo/gamma-client";

const client = new GammaClient({
  baseURL: "https://gamma-api.polymarket.com",
  timeoutMs: 10_000,
  retries: 2,
  rateLimit: { burst: 5, ratePerSec: 5 },
  cache: { ttlMs: 5_000 },
  userAgent: "my-app/1.0",
});

// Example usage will be added in later phases
```

## API Coverage

This client covers all Polymarket Gamma API endpoints:

- **Health** - Health check endpoints
- **Sports** - Team listings and metadata
- **Tags** - Tag management and relationships
- **Events** - Event listings and details
- **Markets** - Market data and information
- **Series** - Series listings and details
- **Comments** - Comment system
- **Search** - Search across markets, events, and profiles

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run linting
npm run lint

# Type check
npm run typecheck

# Build
npm run build
```

## License

MIT
