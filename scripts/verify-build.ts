#!/usr/bin/env tsx

/**
 * Build Verification Script
 * 
 * This script verifies that the build output is correct and optimized.
 */

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

async function verifyBuild() {
  console.log('🔍 Verifying build output...');
  
  const distDir = join(process.cwd(), 'dist');
  
  if (!existsSync(distDir)) {
    console.error('❌ dist/ directory not found. Run npm run build first.');
    process.exit(1);
  }
  
  // Check main entry point
  const mainFile = join(distDir, 'index.js');
  if (!existsSync(mainFile)) {
    console.error('❌ dist/index.js not found');
    process.exit(1);
  }
  
  // Check type definitions
  const typesFile = join(distDir, 'index.d.ts');
  if (!existsSync(typesFile)) {
    console.error('❌ dist/index.d.ts not found');
    process.exit(1);
  }
  
  // Check source maps
  const sourceMapFile = join(distDir, 'index.js.map');
  if (!existsSync(sourceMapFile)) {
    console.error('❌ dist/index.js.map not found');
    process.exit(1);
  }
  
  // Verify ESM format
  const mainContent = readFileSync(mainFile, 'utf8');
  if (!mainContent.includes('export')) {
    console.error('❌ Main file does not contain exports');
    process.exit(1);
  }
  
  // Check for CommonJS syntax
  if (mainContent.includes('module.exports') || mainContent.includes('require(')) {
    console.error('❌ Main file contains CommonJS syntax');
    process.exit(1);
  }
  
  // Verify type definitions
  const typesContent = readFileSync(typesFile, 'utf8');
  if (!typesContent.includes('export')) {
    console.error('❌ Type definitions do not contain exports');
    process.exit(1);
  }
  
  // Check for any types (but allow unknown types)
  if (typesContent.includes(': any')) {
    console.error('❌ Type definitions contain "any" types');
    process.exit(1);
  }
  
  console.log('✅ Build output verification passed');
}

// Run verification
if (import.meta.url === `file://${process.argv[1]}`) {
  verifyBuild().catch(console.error);
}
