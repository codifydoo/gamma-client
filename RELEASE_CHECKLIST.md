# Release Checklist

## Pre-Release Checks

### Code Quality
- [ ] All tests pass (`npm run test`)
- [ ] Test coverage is 90%+ (`npm run test:coverage`)
- [ ] Linting passes (`npm run lint`)
- [ ] Type checking passes (`npm run typecheck`)
- [ ] No `any` types in public API (`npm run verify-types`)
- [ ] Public API is properly exported (`npm run verify-api`)

### Build Verification
- [ ] Build succeeds (`npm run build`)
- [ ] Build output is correct (`npm run verify-build`)
- [ ] Bundle size is reasonable (`npm run analyze-bundle`)
- [ ] ESM format is correct
- [ ] Type definitions are generated
- [ ] Source maps are generated

### Documentation
- [ ] README.md is up to date
- [ ] JSDoc comments are complete
- [ ] Examples are runnable
- [ ] API reference is accurate
- [ ] Troubleshooting guide is complete

### Package Configuration
- [ ] package.json version is correct
- [ ] package.json metadata is complete
- [ ] Entry points are correct
- [ ] Files array includes all necessary files
- [ ] Dependencies are up to date
- [ ] Engines field specifies Node.js version

### CI/CD
- [ ] GitHub Actions workflow passes
- [ ] All quality gates pass
- [ ] Coverage reporting works
- [ ] Release workflow is configured

## Release Process

### 1. Version Bump
```bash
# Update version in package.json
npm version patch  # or minor, major
```

### 2. Final Verification
```bash
# Run all checks
npm run prepublishOnly

# Dry run publish
npm run release:dry-run
```

### 3. Publish
```bash
# Publish to NPM
npm publish
```

### 4. Post-Release
- [ ] Create GitHub release
- [ ] Update changelog
- [ ] Announce release
- [ ] Monitor for issues

## Rollback Plan

If issues are discovered after release:

1. **Immediate**: Unpublish the version
   ```bash
   npm unpublish @codifydoo/gamma-client@1.0.0
   ```

2. **Fix**: Address the issues
3. **Re-release**: Publish a new version
4. **Communicate**: Notify users of the issue and fix
