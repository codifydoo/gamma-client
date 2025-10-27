#!/usr/bin/env tsx

/**
 * Complete Release Validation Script
 *
 * This script runs all validation checks required for release.
 */

import { execSync } from 'child_process';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

async function validateRelease() {
  console.log('🚀 Running complete release validation...');

  const checks = [
    { name: 'Install Dependencies', command: 'pnpm install' },
    { name: 'Lint', command: 'pnpm run lint' },
    { name: 'Type Check', command: 'pnpm run typecheck' },
    { name: 'Test', command: 'pnpm run test:coverage --run' },
    { name: 'Build', command: 'pnpm run build' },
    { name: 'Verify Build', command: 'pnpm run verify-build' },
    { name: 'Analyze Bundle', command: 'pnpm run analyze-bundle' },
    { name: 'Verify Types', command: 'pnpm run verify-types' },
    { name: 'Verify API', command: 'pnpm run verify-api' },
  ];

  for (const check of checks) {
    console.log(`\n🔍 ${check.name}...`);
    try {
      execSync(check.command, { stdio: 'inherit' });
      console.log(`✅ ${check.name} passed`);
    } catch (error) {
      console.error(`❌ ${check.name} failed`);
      process.exit(1);
    }
  }

  // Additional file checks
  console.log('\n🔍 File existence checks...');

  const requiredFiles = [
    'README.md',
    'LICENSE',
    'package.json',
    'tsconfig.json',
    'tsup.config.ts',
    'dist/index.js',
    'dist/index.d.ts',
    'dist/index.js.map',
  ];

  for (const file of requiredFiles) {
    if (!existsSync(join(process.cwd(), file))) {
      console.error(`❌ Required file not found: ${file}`);
      process.exit(1);
    }
    console.log(`✅ ${file} exists`);
  }

  // Check package.json
  console.log('\n🔍 Package.json validation...');

  const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));

  const requiredFields = [
    'name',
    'version',
    'description',
    'main',
    'types',
    'exports',
    'files',
    'scripts',
    'dependencies',
    'devDependencies',
    'license',
    'author',
    'repository',
    'bugs',
    'homepage',
  ];

  for (const field of requiredFields) {
    if (!packageJson[field]) {
      console.error(`❌ Required field missing from package.json: ${field}`);
      process.exit(1);
    }
    console.log(`✅ ${field} is present`);
  }

  console.log('\n🎉 All validation checks passed! Ready for release.');
}

// Run validation
if (import.meta.url === `file://${process.argv[1]}`) {
  validateRelease().catch(console.error);
}
