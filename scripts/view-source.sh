#!/bin/bash

# View-source fetcher script
# Usage: ./view-source.sh <URL>

if [ $# -eq 0 ]; then
    echo "Usage: $0 <URL>"
    echo "Example: $0 https://docs.polymarket.com/api-reference/markets/list-markets"
    exit 1
fi

URL="$1"

# Validate URL format (basic check)
if [[ ! $URL =~ ^https?:// ]]; then
    echo "Error: Invalid URL format. Must start with http:// or https://"
    exit 1
fi

echo "Fetching view-source for: $URL"
echo ""

# Use curl to fetch the content
curl -s -L \
    -H "User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36" \
    --max-time 30 \
    --max-redirs 5 \
    "$URL"

# Check if curl was successful
if [ $? -ne 0 ]; then
    echo ""
    echo "Error: Failed to fetch URL. Please check the URL and your internet connection."
    exit 1
fi
