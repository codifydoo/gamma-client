
# **AI Build Prompt — “Gamma Client” TypeScript Library (Polymarket Gamma API)**

## 🎯 Objective
Build a production-ready **TypeScript client library** for the **Polymarket Gamma API (read-only market data)** that exposes ergonomic methods, **strict request/response types**, **Zod validators**, robust **retry/rate-limiting**, and first-class **developer DX**.  
This client will cover **all endpoints listed below** (Health, Sports, Tags, Events, Markets, Series, Comments, Search).

> **Critical instruction:** for **every endpoint**, open the docs page **AND** its **page source** (e.g., `view-source:https://...`) to extract the **full schema, nested child objects, and field types** that might not be fully shown in the rendered page. **Mirror those schemas exactly** in the generated TypeScript types and Zod schemas. When API fields are known to be **JSON-encoded strings for arrays** (e.g., `outcomes`, `outcomePrices`, `clobTokenIds`), provide **helpers** that parse and normalize them into arrays for consumers.

---

## ✅ Deliverables
1. **NPM-ready library**: `@your-scope/gamma-client`
2. **ESM build** (and optional CJS dual output if trivial)
3. **Typed SDK** with:
   - Request **interfaces** for all query/path params  
   - Response **interfaces** for all shapes (including nested/child objects)
   - **Zod validators** per response and request (where useful)
4. **Runtime client** with:
   - `axios` transport with interceptors
   - Retries on `429/5xx` with **exponential backoff + jitter**
   - Simple **rate limiter** (token bucket) to respect polite usage
   - Optional **in-memory cache** (TTL) for idempotent reads
   - **Cursor pagination helpers**
   - **Normalization helpers** for JSON-encoded array fields
5. **100% typed public API** (no `any`)
6. **Unit tests** (Vitest) including schema validation + edge cases
7. **Examples** directory with runnable snippets
8. **Docs**: top-level README and JSDoc for all methods
9. **CI** (GitHub Actions): lint, typecheck, test, build

---

## 🧱 Project Scaffold
```
gamma-client/
  package.json
  tsconfig.json
  src/
    index.ts
    http/axios.ts              # axios instance + interceptors
    core/retry.ts              # retry + backoff + jitter
    core/ratelimit.ts          # token bucket
    core/cache.ts              # in-memory TTL cache
    util/normalize.ts          # JSON-string-to-array helpers, number coercion
    util/pagination.ts         # cursor/offset helpers
    types/health.ts
    types/sports.ts
    types/tags.ts
    types/events.ts
    types/markets.ts
    types/series.ts
    types/comments.ts
    types/search.ts
    z/health.ts                # zod schemas mirror types/*
    z/sports.ts
    z/tags.ts
    z/events.ts
    z/markets.ts
    z/series.ts
    z/comments.ts
    z/search.ts
    clients/health.ts          # method implementations
    clients/sports.ts
    clients/tags.ts
    clients/events.ts
    clients/markets.ts
    clients/series.ts
    clients/comments.ts
    clients/search.ts
    GammaClient.ts             # composed client exposing all namespaces
  tests/
    health.test.ts
    sports.test.ts
    tags.test.ts
    events.test.ts
    markets.test.ts
    series.test.ts
    comments.test.ts
    search.test.ts
  README.md
  LICENSE
```

---

## 🔌 Transport & Configuration
- Default base URL: `https://gamma-api.polymarket.com`
- Create `createAxios(baseURL, userAgent?, timeoutMs?)`
- Interceptors:
  - **Request**: attach UA; log `method path params` at debug level
  - **Response**: if `429/5xx`, pass through **retry** utility; else return
- Retry policy:
  - Default: `retries=2`, `baseDelayMs=400`, **exponential backoff with jitter**
- Rate limiting:
  - Token bucket default: `burst=5`, `rate=5 req/sec` (configurable)
- Cache:
  - Optional `cache: { ttlMs?: number }` for GETs by key (path+params)

---

## 🧠 Normalization Rules (Helpers)
Some Gamma fields are strings that represent arrays or numbers:
- `outcomes`, `shortOutcomes`, `outcomePrices`, `clobTokenIds` → **JSON strings -> arrays**
- Numeric-like strings: `volume`, `liquidity`, etc. → number coercion helpers
Provide utilities:
```ts
parseJsonArray<T=unknown>(value: unknown): T[] | undefined;
toNumber(value: unknown): number | undefined;
toNumberArray(value: unknown): number[] | undefined;
toStringArray(value: unknown): string[] | undefined;
```

---

## 📚 Endpoint Coverage & Method Specs
**For each endpoint** create:
- `types/*.ts`: Request/Response **interfaces**
- `z/*.ts`: **Zod** schemas mirroring the interfaces
- `clients/*.ts`: Concrete methods
- Add to `GammaClient` namespace (e.g., `client.markets.list(params)`)

> Always extract **full shapes** from the **rendered docs** AND **page source** (`view-source:`) to include **all child objects and fields**.

### 1) Health
- **Health check**  
  Docs: `https://docs.polymarket.com/api-reference/health/health-check`  
  Method: `client.health.check(): Promise<HealthResponse>`

### 2) Sports
- **List teams**  
  `https://docs.polymarket.com/api-reference/sports/list-teams`  
  `client.sports.listTeams(params?): Promise<ListTeamsResponse>`
- **Get sports metadata information**  
  `https://docs.polymarket.com/api-reference/sports/get-sports-metadata-information`  
  `client.sports.getMetadata(): Promise<SportsMetadataResponse>`

### 3) Tags
- **List tags**  
  `https://docs.polymarket.com/api-reference/tags/list-tags`  
  `client.tags.list(params): Promise<ListTagsResponse>`
- **Get tag by id**  
  `https://docs.polymarket.com/api-reference/tags/get-tag-by-id`  
  `client.tags.getById(id): Promise<Tag>`
- **Get tag by slug**  
  `https://docs.polymarket.com/api-reference/tags/get-tag-by-slug`  
  `client.tags.getBySlug(slug): Promise<Tag>`
- **Get related tags (relationships) by tag id**  
  `https://docs.polymarket.com/api-reference/tags/get-related-tags-relationships-by-tag-id`  
  `client.tags.getRelationshipsById(id): Promise<TagRelationships>`
- **Get related tags (relationships) by tag slug**  
  `https://docs.polymarket.com/api-reference/tags/get-related-tags-relationships-by-tag-slug`  
  `client.tags.getRelationshipsBySlug(slug): Promise<TagRelationships>`
- **Get tags related to a tag id**  
  `https://docs.polymarket.com/api-reference/tags/get-tags-related-to-a-tag-id`  
  `client.tags.getRelatedToId(id): Promise<Tag[]>`
- **Get tags related to a tag slug**  
  `https://docs.polymarket.com/api-reference/tags/get-tags-related-to-a-tag-slug`  
  `client.tags.getRelatedToSlug(slug): Promise<Tag[]>`

### 4) Events
- **List events**  
  `https://docs.polymarket.com/api-reference/events/list-events`  
  `client.events.list(params): Promise<ListEventsResponse>`
- **Get event by id**  
  `https://docs.polymarket.com/api-reference/events/get-event-by-id`  
  `client.events.getById(id): Promise<Event>`
- **Get event tags**  
  `https://docs.polymarket.com/api-reference/events/get-event-tags`  
  `client.events.getTags(eventId): Promise<Tag[]>`
- **Get event by slug**  
  `https://docs.polymarket.com/api-reference/events/get-event-by-slug`  
  `client.events.getBySlug(slug): Promise<Event>`

### 5) Markets
- **List markets**  
  `https://docs.polymarket.com/api-reference/markets/list-markets`  
  `client.markets.list(params): Promise<ListMarketsResponse>`
- **Get market by id**  
  `https://docs.polymarket.com/api-reference/markets/get-market-by-id`  
  `client.markets.getById(id): Promise<Market>`
- **Get market tags by id**  
  `https://docs.polymarket.com/api-reference/markets/get-market-tags-by-id`  
  `client.markets.getTags(marketId): Promise<Tag[]>`
- **Get market by slug**  
  `https://docs.polymarket.com/api-reference/markets/get-market-by-slug`  
  `client.markets.getBySlug(slug): Promise<Market>`

### 6) Series
- **List series**  
  `https://docs.polymarket.com/api-reference/series/list-series`  
  `client.series.list(params): Promise<ListSeriesResponse>`
- **Get series by id**  
  `https://docs.polymarket.com/api-reference/series/get-series-by-id`  
  `client.series.getById(id): Promise<Series>`

### 7) Comments
- **List comments**  
  `https://docs.polymarket.com/api-reference/comments/list-comments`  
  `client.comments.list(params): Promise<ListCommentsResponse>`
- **Get comments by comment id**  
  `https://docs.polymarket.com/api-reference/comments/get-comments-by-comment-id`  
  `client.comments.getById(id): Promise<Comment>`
- **Get comments by user address**  
  `https://docs.polymarket.com/api-reference/comments/get-comments-by-user-address`  
  `client.comments.getByUserAddress(addr, params?): Promise<ListCommentsResponse>`

### 8) Search
- **Search markets, events, and profiles**  
  `https://docs.polymarket.com/api-reference/search/search-markets-events-and-profiles`  
  `client.search.query(params): Promise<SearchResponse>`

---

## 🧪 Testing & Quality
- **Vitest**: unit tests per client, mock axios responses
- Validate **Zod** parsers against **sample payloads from page source**
- Edge cases: empty arrays, `null` fields, JSON-encoded arrays, large pagination
- CI must run: `lint`, `typecheck`, `test`, `build`

---

## 📝 Coding Standards
- TS `strict: true`, no `any`
- Prefer **readonly** and **narrow types**
- Functions documented with **TSDoc**
- Public API stable + exported from `src/index.ts`
- Keep **request** types separate from **response** types
- Prefer **camelCase** for fields in code; **do not mutate** API field names when typing responses (mirror exact shapes)

---

## 🧩 Public API Shape (example)
```ts
import { GammaClient } from "@your-scope/gamma-client";

const client = new GammaClient({
  baseURL: "https://gamma-api.polymarket.com",
  timeoutMs: 10_000,
  retries: 2,
  rateLimit: { burst: 5, ratePerSec: 5 },
  cache: { ttlMs: 5_000 },
  userAgent: "market-bot/1.0",
});

// Markets
const markets = await client.markets.list({ active: true, limit: 100 });
const m = await client.markets.getBySlug("bitcoin-up-or-down-oct-2");

// Events
const events = await client.events.list({ limit: 50 });
const eventTags = await client.events.getTags("123");

// Tags
const related = await client.tags.getRelatedToSlug("us-elections");

// Search
const results = await client.search.query({ q: "bitcoin", limit: 20 });
```

---

## 📦 Packaging & Scripts
- `npm run build` → `dist/` (ESM; optionally add CJS)
- `npm run test`, `npm run lint`, `npm run typecheck`
- `prepublishOnly` → run build + tests
- Export tree-shakeable namespaces: `health`, `sports`, `tags`, `events`, `markets`, `series`, `comments`, `search`

---

## 🔐 Non-Goals
- **No trading / order placement** (that’s CLOB; out of scope)
- **No wallet signing**

---

## ✅ Acceptance Criteria Checklist
- [ ] All endpoints implemented with **request/response types**
- [ ] **Zod** schemas match **view-source** payloads (child objects included)
- [ ] **Normalization helpers** for JSON-encoded arrays
- [ ] Pagination helpers + examples
- [ ] Retries + rate limiting + optional cache
- [ ] 90%+ unit test coverage on clients & schemas
- [ ] Clean README with usage + examples
- [ ] CI green on lint / typecheck / test / build
