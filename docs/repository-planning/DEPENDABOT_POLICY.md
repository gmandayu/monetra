# Dependabot Review & Merge Policy

## General Rules

- All Dependabot pull requests require manual review before merging.
- All required CI checks must pass.
- Automatic merging is disabled.
- Review dependency changes for security, compatibility, and project impact.
- Ensure `package.json` and `pnpm-lock.yaml` remain consistent.

## Update Policies

### Patch Updates

- Review changelog and release notes.
- Verify CI checks.
- Merge when no compatibility issues are identified.

### Minor Updates

- Review changelog and new features.
- Check backward compatibility.
- Verify relevant tests and builds before merging.

### Major Updates

- Require thorough manual review.
- Review breaking changes and migration instructions.
- Run relevant tests and builds.
- Update application code when necessary.

### Expo-Related Updates

- Verify compatibility with the current Expo SDK.
- Use Expo-compatible package versions.
- Run Expo dependency validation.
- Test relevant mobile functionality.
- Review native module compatibility before merging.

## Merge Requirements

- No unresolved critical security concerns.
- Required CI checks must pass.
- No known breaking changes remain unaddressed.
- Relevant application functionality must be verified.
