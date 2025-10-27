#!/bin/bash

# Release script for gamma-client
# Usage: ./scripts/release.sh [patch|minor|major]

set -e

# Check if version type is provided
if [ -z "$1" ]; then
    echo "Usage: $0 [patch|minor|major]"
    echo "  patch: 1.0.0 -> 1.0.1 (bug fixes)"
    echo "  minor: 1.0.0 -> 1.1.0 (new features)"
    echo "  major: 1.0.0 -> 2.0.0 (breaking changes)"
    exit 1
fi

VERSION_TYPE=$1

echo "🚀 Starting release process for $VERSION_TYPE version..."

# Ensure we're on main branch
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "❌ You must be on the main branch to release. Current branch: $CURRENT_BRANCH"
    exit 1
fi

# Ensure working directory is clean
if [ -n "$(git status --porcelain)" ]; then
    echo "❌ Working directory is not clean. Please commit or stash your changes."
    exit 1
fi

# Pull latest changes
echo "📥 Pulling latest changes..."
git pull origin main

# Run validation checks
echo "🔍 Running validation checks..."
pnpm run build
pnpm run test
pnpm run typecheck
pnpm run lint
pnpm run verify-build

# Update version
echo "📦 Updating version..."
NEW_VERSION=$(pnpm version $VERSION_TYPE --no-git-tag-version)
echo "✅ Version updated to $NEW_VERSION"

# Commit version change
git add package.json
git commit -m "chore: bump version to $NEW_VERSION"

# Create and push tag
TAG="v$NEW_VERSION"
echo "🏷️  Creating tag $TAG..."
git tag $TAG
git push origin main
git push origin $TAG

echo "🎉 Release $TAG created and pushed!"
echo "📋 GitHub Action will automatically publish the package to GitHub Packages"
echo "🔗 Check the Actions tab in your GitHub repository to monitor the publish process"
