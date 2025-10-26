#!/usr/bin/env node

import axios from 'axios';
import { URL } from 'url';

/**
 * Fetches the view-source content of a given URL
 * @param {string} url - The URL to fetch view-source for
 * @returns {Promise<string>} The HTML source content
 */
async function fetchViewSource(url) {
  try {
    // Validate URL format
    new URL(url);
    
    console.log(`Fetching view-source for: ${url}`);
    
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      timeout: 30000, // 30 second timeout
      maxRedirects: 5
    });
    
    return response.data;
  } catch (error) {
    if (error.code === 'ERR_INVALID_URL') {
      throw new Error(`Invalid URL format: ${url}`);
    } else if (error.code === 'ENOTFOUND') {
      throw new Error(`Domain not found: ${url}`);
    } else if (error.code === 'ECONNREFUSED') {
      throw new Error(`Connection refused: ${url}`);
    } else if (error.response) {
      throw new Error(`HTTP ${error.response.status}: ${error.response.statusText}`);
    } else {
      throw new Error(`Network error: ${error.message}`);
    }
  }
}

/**
 * Main function to handle command line arguments
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: node view-source.js <URL>');
    console.log('Example: node view-source.js https://docs.polymarket.com/api-reference/markets/list-markets');
    process.exit(1);
  }
  
  const url = args[0];
  
  try {
    const sourceContent = await fetchViewSource(url);
    console.log('\n--- VIEW SOURCE ---');
    console.log(sourceContent);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Run the script if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { fetchViewSource };
