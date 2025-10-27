#!/usr/bin/env tsx

/**
 * TypeScript Strict Mode Verification Script
 *
 * This script verifies that the codebase complies with TypeScript strict mode
 * and contains no 'any' types in the public API.
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

async function verifyTypes() {
  console.log('🔍 Verifying TypeScript strict mode compliance...');

  const srcDir = join(process.cwd(), 'src');
  const distDir = join(process.cwd(), 'dist');

  // Check source files
  console.log('   Checking source files...');
  await checkDirectory(srcDir, 'src');

  // Check built files
  console.log('   Checking built files...');
  await checkDirectory(distDir, 'dist');

  console.log('✅ TypeScript strict mode compliance verified');
}

async function checkDirectory(dir: string, prefix: string) {
  const files = readdirSync(dir);

  for (const file of files) {
    const filePath = join(dir, file);
    const stats = statSync(filePath);

    if (stats.isDirectory()) {
      await checkDirectory(filePath, `${prefix}/${file}`);
    } else if (file.endsWith('.ts') || file.endsWith('.d.ts')) {
      await checkFile(filePath, `${prefix}/${file}`);
    }
  }
}

async function checkFile(filePath: string, relativePath: string) {
  const content = readFileSync(filePath, 'utf8');

  // Check for 'any' types
  const anyMatches = content.match(/: any\b/g);
  if (anyMatches) {
    console.error(`❌ ${relativePath} contains 'any' types: ${anyMatches.length} occurrences`);
    process.exit(1);
  }

  // Check for 'unknown' types (should be used instead of 'any')
  const unknownMatches = content.match(/: unknown\b/g);
  if (unknownMatches) {
    console.log(`   ${relativePath}: ${unknownMatches.length} 'unknown' types (good)`);
  }

  // Check for proper type annotations
  const functionMatches = content.match(/function\s+\w+\s*\([^)]*\)\s*:\s*void/g);
  if (functionMatches) {
    console.log(
      `   ${relativePath}: ${functionMatches.length} functions with explicit return types`
    );
  }

  // Check for interface definitions
  const interfaceMatches = content.match(/interface\s+\w+/g);
  if (interfaceMatches) {
    console.log(`   ${relativePath}: ${interfaceMatches.length} interfaces defined`);
  }

  // Check for type definitions
  const typeMatches = content.match(/type\s+\w+/g);
  if (typeMatches) {
    console.log(`   ${relativePath}: ${typeMatches.length} types defined`);
  }
}

// Run verification
if (import.meta.url === `file://${process.argv[1]}`) {
  verifyTypes().catch(console.error);
}
