# View-Source Scripts

This directory contains scripts to fetch the view-source content of any URL.

## Available Scripts

### 1. Node.js Script (`view-source.js`)

A Node.js script that uses axios to fetch URL content.

**Usage:**
```bash
node scripts/view-source.js <URL>
```

**Example:**
```bash
node scripts/view-source.js https://docs.polymarket.com/api-reference/markets/list-markets
```

**Features:**
- URL validation
- Error handling for various network issues
- User-Agent header to avoid blocking
- 30-second timeout
- Follows redirects (max 5)

### 2. Shell Script (`view-source.sh`)

A bash script that uses curl to fetch URL content.

**Usage:**
```bash
./scripts/view-source.sh <URL>
```

**Example:**
```bash
./scripts/view-source.sh https://docs.polymarket.com/api-reference/markets/list-markets
```

**Features:**
- Basic URL validation
- User-Agent header
- 30-second timeout
- Follows redirects (max 5)
- Error handling

## Requirements

### Node.js Script
- Node.js (already available in this project)
- axios (already installed as dependency)

### Shell Script
- curl (available on most Unix-like systems)
- bash

## Error Handling

Both scripts handle common errors:
- Invalid URL format
- Domain not found
- Connection refused
- HTTP errors
- Timeout errors

## Output

Both scripts output the raw HTML source content of the provided URL to stdout.
