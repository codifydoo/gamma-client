#!/usr/bin/env tsx

/**
 * Rate Limiting Example
 * 
 * This example demonstrates the rate limiting capabilities of the Gamma Client,
 * including different rate limit configurations and how they affect request timing.
 */

import { GammaClient } from '@codifydoo/gamma-client';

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
