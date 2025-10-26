#!/usr/bin/env tsx

/**
 * Search Example
 * 
 * This example demonstrates the search capabilities of the Gamma Client,
 * including different search types, filters, and result processing.
 */

import { GammaClient } from '@codifydoo/gamma-client';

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
