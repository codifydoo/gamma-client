#!/usr/bin/env tsx

/**
 * NPM Publication Script
 * 
 * This script handles the NPM publication process with proper validation.
 */

import { execSync } from 'child_process';
import { readFileSync } from 'fs';

async function publish() {
  console.log('📦 Starting NPM publication process...');
  
  // Read package.json to get version
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
  const version = packageJson.version;
  
  console.log(`📋 Publishing version ${version}...`);
  
  try {
    // Run all validation checks
    console.log('\n🔍 Running validation checks...');
    execSync('npm run prepublishOnly', { stdio: 'inherit' });
    
    // Dry run publish
    console.log('\n🔍 Dry run publish...');
    execSync('npm publish --dry-run', { stdio: 'inherit' });
    
    // Confirm publication
    console.log('\n❓ Ready to publish. Continue? (y/N)');
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    const answer = await new Promise<string>((resolve) => {
      rl.question('', resolve);
    });
    
    rl.close();
    
    if (answer.toLowerCase() !== 'y' && answer.toLowerCase() !== 'yes') {
      console.log('❌ Publication cancelled');
      process.exit(0);
    }
    
    // Publish
    console.log('\n📦 Publishing to NPM...');
    execSync('npm publish', { stdio: 'inherit' });
    
    console.log(`\n🎉 Successfully published ${packageJson.name}@${version}`);
    console.log(`📋 Package URL: https://www.npmjs.com/package/${packageJson.name}`);
    
  } catch (error) {
    console.error('❌ Publication failed:', error);
    process.exit(1);
  }
}

// Run publication
if (import.meta.url === `file://${process.argv[1]}`) {
  publish().catch(console.error);
}
