#!/usr/bin/env tsx

/**
 * Basic Usage Example
 * 
 * This example demonstrates the fundamental usage patterns of the Gamma Client,
 * including client initialization, basic API calls, and error handling.
 */

import { GammaClient } from '@codifydoo/gamma-client';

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
