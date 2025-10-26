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
import { parseJsonArray } from '@codifydoo/gamma-client';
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

1. Check the [GitHub Issues](https://github.com/codifydoo/gamma-client/issues)
2. Create a new issue with:
   - Code example that reproduces the problem
   - Error messages
   - Expected vs actual behavior
   - Environment details (Node.js version, OS, etc.)
3. Join the [Discussions](https://github.com/codifydoo/gamma-client/discussions) for general questions
