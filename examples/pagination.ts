#!/usr/bin/env tsx

/**
 * Pagination Example
 * 
 * This example demonstrates how to handle pagination when fetching large datasets
 * from the Gamma API, including both offset-based and cursor-based pagination.
 */

import { GammaClient } from '@codifydoo/gamma-client';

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
