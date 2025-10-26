# Phase 1: Project Foundation & Infrastructure

## Overview

This phase establishes the foundational infrastructure for the Gamma Client TypeScript library, including project setup, build tooling, HTTP transport layer, core utilities, and CI/CD pipeline.

## Goals

- Set up a production-ready TypeScript project with proper build configuration
- Implement robust HTTP client with retry logic, rate limiting, and caching
- Create core utilities for normalization and pagination
- Establish CI/CD pipeline for automated testing and building

## Detailed Tasks

### 1. Project Initialization

#### Package Configuration

Create `package.json` with the following structure:

```json
{
  "name": "@your-scope/gamma-client",
  "version": "1.0.0",
  "description": "TypeScript client library for Polymarket Gamma API",
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    }
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsup",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src/**/*.ts",
    "lint:fix": "eslint src/**/*.ts --fix",
    "typecheck": "tsc --noEmit",
    "prepublishOnly": "npm run build && npm run test && npm run typecheck"
  },
  "dependencies": {
    "axios": "^1.6.0",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "tsup": "^7.0.0",
    "typescript": "^5.0.0",
    "vitest": "^1.0.0"
  }
}
```

#### TypeScript Configuration

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "node",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

#### Build Configuration

Create `tsup.config.ts`:

```typescript
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  minify: false,
  target: "es2022",
  outDir: "dist",
});
```

### 2. Core HTTP Infrastructure

#### Axios Instance (`src/http/axios.ts`)

```typescript
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

export interface AxiosConfig {
  baseURL: string;
  timeoutMs?: number;
  userAgent?: string;
}

export function createAxios(config: AxiosConfig): AxiosInstance {
  const instance = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeoutMs ?? 10_000,
    headers: {
      "User-Agent": config.userAgent ?? "gamma-client/1.0.0",
      "Content-Type": "application/json",
    },
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      console.debug(`[HTTP] ${config.method?.toUpperCase()} ${config.url}`, {
        params: config.params,
      });
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor for retry logic
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const config = error.config;
      if (!config || config.__retryCount >= 2) {
        return Promise.reject(error);
      }

      config.__retryCount = config.__retryCount || 0;
      config.__retryCount += 1;

      // Only retry on 429 or 5xx errors
      if (error.response?.status === 429 || error.response?.status >= 500) {
        const delay = calculateRetryDelay(config.__retryCount);
        await new Promise((resolve) => setTimeout(resolve, delay));
        return instance(config);
      }

      return Promise.reject(error);
    }
  );

  return instance;
}

function calculateRetryDelay(retryCount: number): number {
  const baseDelay = 400;
  const exponentialDelay = baseDelay * Math.pow(2, retryCount - 1);
  const jitter = Math.random() * 0.1 * exponentialDelay;
  return exponentialDelay + jitter;
}
```

### 3. Core Utilities

#### Retry Logic (`src/core/retry.ts`)

```typescript
export interface RetryConfig {
  maxRetries?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
}

export class RetryManager {
  private config: Required<RetryConfig>;

  constructor(config: RetryConfig = {}) {
    this.config = {
      maxRetries: config.maxRetries ?? 2,
      baseDelayMs: config.baseDelayMs ?? 400,
      maxDelayMs: config.maxDelayMs ?? 10_000,
    };
  }

  async execute<T>(
    operation: () => Promise<T>,
    shouldRetry: (error: any) => boolean = () => true
  ): Promise<T> {
    let lastError: any;

    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;

        if (attempt === this.config.maxRetries || !shouldRetry(error)) {
          throw error;
        }

        const delay = this.calculateDelay(attempt);
        await this.sleep(delay);
      }
    }

    throw lastError;
  }

  private calculateDelay(attempt: number): number {
    const exponentialDelay = this.config.baseDelayMs * Math.pow(2, attempt);
    const jitter = Math.random() * 0.1 * exponentialDelay;
    return Math.min(exponentialDelay + jitter, this.config.maxDelayMs);
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
```

#### Rate Limiting (`src/core/ratelimit.ts`)

```typescript
export interface RateLimitConfig {
  burst: number;
  ratePerSec: number;
}

export class TokenBucket {
  private tokens: number;
  private lastRefill: number;
  private readonly maxTokens: number;
  private readonly refillRate: number;

  constructor(config: RateLimitConfig) {
    this.maxTokens = config.burst;
    this.tokens = config.burst;
    this.refillRate = config.ratePerSec;
    this.lastRefill = Date.now();
  }

  async acquire(tokens: number = 1): Promise<void> {
    this.refill();

    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return;
    }

    const waitTime = ((tokens - this.tokens) / this.refillRate) * 1000;
    await this.sleep(waitTime);
    this.tokens -= tokens;
  }

  private refill(): void {
    const now = Date.now();
    const timePassed = (now - this.lastRefill) / 1000;
    const tokensToAdd = timePassed * this.refillRate;

    this.tokens = Math.min(this.maxTokens, this.tokens + tokensToAdd);
    this.lastRefill = now;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
```

#### Cache (`src/core/cache.ts`)

```typescript
interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

export class TTLCache<T> {
  private cache = new Map<string, CacheEntry<T>>();
  private readonly defaultTTL: number;

  constructor(defaultTTLMs: number = 5_000) {
    this.defaultTTL = defaultTTLMs;
  }

  get(key: string): T | undefined {
    const entry = this.cache.get(key);

    if (!entry) {
      return undefined;
    }

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return undefined;
    }

    return entry.value;
  }

  set(key: string, value: T, ttlMs?: number): void {
    const ttl = ttlMs ?? this.defaultTTL;
    this.cache.set(key, {
      value,
      expiresAt: Date.now() + ttl,
    });
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}
```

### 4. Utility Functions

#### Normalization (`src/util/normalize.ts`)

```typescript
export function parseJsonArray<T = unknown>(value: unknown): T[] | undefined {
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : undefined;
    } catch {
      return undefined;
    }
  }

  if (Array.isArray(value)) {
    return value;
  }

  return undefined;
}

export function toNumber(value: unknown): number | undefined {
  if (typeof value === "number") {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return isNaN(parsed) ? undefined : parsed;
  }

  return undefined;
}

export function toNumberArray(value: unknown): number[] | undefined {
  const array = parseJsonArray<unknown>(value);
  if (!array) return undefined;

  const numbers = array
    .map(toNumber)
    .filter((n): n is number => n !== undefined);
  return numbers.length === array.length ? numbers : undefined;
}

export function toStringArray(value: unknown): string[] | undefined {
  const array = parseJsonArray<unknown>(value);
  if (!array) return undefined;

  const strings = array.map(String);
  return strings;
}
```

#### Pagination (`src/util/pagination.ts`)

```typescript
export interface CursorPaginationParams {
  limit?: number;
  cursor?: string;
}

export interface OffsetPaginationParams {
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  nextCursor?: string;
  hasMore?: boolean;
}

export function buildCursorParams(
  params: CursorPaginationParams
): Record<string, string> {
  const query: Record<string, string> = {};

  if (params.limit !== undefined) {
    query.limit = params.limit.toString();
  }

  if (params.cursor) {
    query.cursor = params.cursor;
  }

  return query;
}

export function buildOffsetParams(
  params: OffsetPaginationParams
): Record<string, string> {
  const query: Record<string, string> = {};

  if (params.limit !== undefined) {
    query.limit = params.limit.toString();
  }

  if (params.offset !== undefined) {
    query.offset = params.offset.toString();
  }

  return query;
}
```

### 5. CI/CD Pipeline

#### GitHub Actions (`.github/workflows/ci.yml`)

```yaml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: npm run typecheck

      - name: Test
        run: npm run test:coverage

      - name: Build
        run: npm run build

      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
```

#### ESLint Configuration (`.eslintrc.js`)

```javascript
module.exports = {
  parser: "@typescript-eslint/parser",
  extends: [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "@typescript-eslint/recommended-requiring-type-checking",
  ],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    project: "./tsconfig.json",
  },
  rules: {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/prefer-readonly": "error",
    "@typescript-eslint/prefer-nullish-coalescing": "error",
    "@typescript-eslint/prefer-optional-chain": "error",
  },
  ignorePatterns: ["dist/", "node_modules/", "*.js"],
};
```

#### Prettier Configuration (`.prettierrc`)

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false
}
```

## Deliverables Checklist

- [x] `package.json` with all dependencies and scripts
- [x] `tsconfig.json` with strict TypeScript configuration
- [x] `tsup.config.ts` for ESM build
- [x] `src/http/axios.ts` - HTTP client with interceptors
- [x] `src/core/retry.ts` - Retry logic with exponential backoff
- [x] `src/core/ratelimit.ts` - Token bucket rate limiter
- [x] `src/core/cache.ts` - TTL cache implementation
- [x] `src/util/normalize.ts` - JSON array and number normalization
- [x] `src/util/pagination.ts` - Pagination helpers
- [x] `.github/workflows/ci.yml` - CI pipeline
- [x] `eslint.config.js` - ESLint configuration (modern flat config)
- [x] `.prettierrc` - Prettier configuration

## Dependencies

This phase has no dependencies on previous phases.

## Next Phase

Phase 2: Type System & Validation Layer - Extract schemas from API docs and create TypeScript types + Zod validators.
