# Release Process

This document describes how to release new versions of the `@codifydoo/gamma-client` package.

## Automated Release Process

The project uses GitHub Actions to automatically publish packages to GitHub Packages when version tags are pushed.

### Quick Release Commands

```bash
# Patch release (1.0.0 -> 1.0.1) - bug fixes
npm run release:patch

# Minor release (1.0.0 -> 1.1.0) - new features
npm run release:minor

# Major release (1.0.0 -> 2.0.0) - breaking changes
npm run release:major
```

### Manual Release Process

If you prefer to do it manually:

1. **Update version in package.json**:
   ```bash
   npm version patch  # or minor, major
   ```

2. **Create and push tag**:
   ```bash
   git tag v$(node -p "require('./package.json').version")
   git push origin main
   git push origin v$(node -p "require('./package.json').version")
   ```

## What Happens During Release

1. **Validation**: All tests, type checks, linting, and build verification run
2. **Version Update**: Package.json version is updated
3. **Git Tag**: A version tag (e.g., `v1.0.1`) is created and pushed
4. **GitHub Action**: Automatically triggered to:
   - Run validation checks
   - Publish to GitHub Packages
   - Create a GitHub release with changelog

## GitHub Action Workflow

The workflow (`.github/workflows/publish.yml`) triggers on:
- **Version tags**: `v*` (e.g., `v1.0.0`, `v1.0.1`)
- **Manual dispatch**: Can be triggered manually from GitHub Actions tab

## Prerequisites

- Must be on `main` branch
- Working directory must be clean (no uncommitted changes)
- GitHub token must have `packages: write` permission

## Package Installation

After release, users can install the package:

```bash
npm install @codifydoo/gamma-client
```

## Monitoring Releases

- Check the **Actions** tab in your GitHub repository to monitor the publish process
- View published packages in **Packages** section of your GitHub organization
- Release notes are automatically generated in the **Releases** section
