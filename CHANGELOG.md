# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial release of Gamma Client TypeScript library
- Full API coverage for all 8 domains (Health, Sports, Tags, Events, Markets, Series, Comments, Search)
- TypeScript types and Zod validation for all endpoints
- Retry logic with exponential backoff and jitter
- Rate limiting with token bucket implementation
- Optional in-memory TTL cache
- Data normalization for JSON-encoded arrays
- Comprehensive unit tests with 90%+ coverage
- JSDoc documentation for all public methods
- Runnable examples demonstrating key functionality
- CI/CD pipeline with automated testing and quality checks

### Features
- **Health API**: Health check endpoint
- **Sports API**: Team listing and metadata
- **Tags API**: Tag management and relationships
- **Events API**: Event listing and details
- **Markets API**: Market listing and details with normalization
- **Series API**: Series listing and details
- **Comments API**: Comment listing and user comments
- **Search API**: Full-text search across all content types

### Technical
- ESM build output with TypeScript declarations
- Strict TypeScript configuration with no `any` types
- Axios-based HTTP client with interceptors
- Comprehensive error handling
- Pagination support for all list endpoints
- Tree-shakeable exports
- Source maps for debugging
- MIT license

## [1.0.0] - 2024-01-01

### Added
- Initial release
