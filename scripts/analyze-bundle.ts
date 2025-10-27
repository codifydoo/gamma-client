#!/usr/bin/env tsx

/**
 * Bundle Size Analysis Script
 * 
 * This script analyzes the bundle size and provides optimization recommendations.
 */

import { readFileSync, statSync } from 'fs';
import { join } from 'path';

async function analyzeBundle() {
  console.log('📊 Analyzing bundle size...');
  
  const distDir = join(process.cwd(), 'dist');
  
  // Get file sizes
  const files = [
    'index.js',
    'index.d.ts',
    'index.js.map'
  ];
  
  let totalSize = 0;
  
  for (const file of files) {
    const filePath = join(distDir, file);
    const stats = statSync(filePath);
    const sizeKB = Math.round(stats.size / 1024 * 100) / 100;
    totalSize += stats.size;
    
    console.log(`   ${file}: ${sizeKB} KB`);
  }
  
  const totalSizeKB = Math.round(totalSize / 1024 * 100) / 100;
  console.log(`   Total: ${totalSizeKB} KB`);
  
  // Check for large dependencies
  const mainContent = readFileSync(join(distDir, 'index.js'), 'utf8');
  
  // Count lines
  const lines = mainContent.split('\n').length;
  console.log(`   Lines of code: ${lines}`);
  
  // Check for minification
  if (mainContent.includes('  ') && mainContent.includes('\n')) {
    console.log('⚠️  Bundle is not minified');
  } else {
    console.log('✅ Bundle appears to be minified');
  }
  
  // Size recommendations
  if (totalSizeKB > 100) {
    console.log('⚠️  Bundle size is large (>100KB). Consider:');
    console.log('   - Tree shaking unused code');
    console.log('   - Splitting into smaller modules');
    console.log('   - Removing unused dependencies');
  } else {
    console.log('✅ Bundle size is reasonable');
  }
}

// Run analysis
if (import.meta.url === `file://${process.argv[1]}`) {
  analyzeBundle().catch(console.error);
}
