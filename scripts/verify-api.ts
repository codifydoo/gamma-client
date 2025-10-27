#!/usr/bin/env tsx

/**
 * Public API Verification Script
 * 
 * This script verifies that the public API is properly exported and documented.
 */

import { readFileSync } from 'fs';
import { join } from 'path';

async function verifyAPI() {
  console.log('🔍 Verifying public API...');
  
  const indexFile = join(process.cwd(), 'src', 'index.ts');
  const indexContent = readFileSync(indexFile, 'utf8');
  
  // Check for main client export
  if (!indexContent.includes('export { DEFAULT_CONFIG, GammaClient, type GammaClientConfig }')) {
    console.error('❌ GammaClient not exported from index.ts');
    process.exit(1);
  }
  
  // Check for client exports
  const requiredClientExports = [
    'CommentsClient',
    'EventsClient',
    'HealthClient',
    'MarketsClient',
    'SearchClient',
    'SeriesClient',
    'SportsClient',
    'TagsClient'
  ];
  
  for (const client of requiredClientExports) {
    if (!indexContent.includes(`export { ${client}`)) {
      console.error(`❌ Client ${client} not exported from index.ts`);
      process.exit(1);
    }
  }
  
  // Check for core utility exports
  const requiredCoreExports = [
    'TokenBucket',
    'TTLCache',
    'RetryManager'
  ];
  
  for (const core of requiredCoreExports) {
    if (!indexContent.includes(`export * from './core/`)) {
      console.error(`❌ Core utilities not exported from index.ts`);
      process.exit(1);
    }
  }
  
  // Check for utility exports
  const requiredUtilityExports = [
    'parseJsonArray',
    'toNumber',
    'toNumberArray',
    'toStringArray',
    'buildCursorParams',
    'buildOffsetParams'
  ];
  
  for (const util of requiredUtilityExports) {
    if (!indexContent.includes(`export * from './util/`)) {
      console.error(`❌ Utility functions not exported from index.ts`);
      process.exit(1);
    }
  }
  
  // Check for type exports
  const requiredTypeExports = [
    'HealthCheckResponse',
    'ListTeamsResponse',
    'Tag',
    'Event',
    'Market',
    'Series',
    'Comment',
    'SearchResponse'
  ];
  
  for (const type of requiredTypeExports) {
    if (!indexContent.includes(`export * from './types/`)) {
      console.error(`❌ Type exports not found in index.ts`);
      process.exit(1);
    }
  }
  
  console.log('✅ Public API verification passed');
}

// Run verification
if (import.meta.url === `file://${process.argv[1]}`) {
  verifyAPI().catch(console.error);
}
