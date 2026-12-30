# Release Management

## Versioning

Monetra follows [Semantic Versioning (SemVer)](https://semver.org/).

Version format:

`MAJOR.MINOR.PATCH`

- **MAJOR**: Breaking changes that are incompatible with previous versions.
- **MINOR**: Backward-compatible feature additions.
- **PATCH**: Backward-compatible bug fixes and minor improvements.

### Pre-release Versions

During initial development, Monetra uses `0.x.x` versions.

Pre-release identifiers follow these conventions:

- `alpha`: Early development and internal testing.
- `beta`: Feature-complete testing and broader validation.
- `rc`: Release candidate before a stable release.

Examples:

- `v0.1.0-alpha.1`
- `v0.1.0-beta.1`
- `v1.0.0-rc.1`

The first stable release will be `v1.0.0`.

## Tag Convention

Git tags follow this format:

`vMAJOR.MINOR.PATCH`

Examples:

- `v0.1.0`
- `v0.2.0`
- `v0.2.1`
- `v1.0.0`
- `v1.1.0`

Pre-release tags include their respective identifiers.

Examples:

- `v0.1.0-alpha.1`
- `v0.1.0-beta.1`
- `v1.0.0-rc.1`

### Tagging Rules

- Use annotated Git tags for releases.
- Prefix all release tags with `v`.
- Tags must reference commits merged into the `main` branch.
- Published release tags must not be moved or reused.
- Each release must have a unique version number.

## Release Notes Strategy

Every release must include release notes describing the changes introduced.

Release notes should be clear, concise, and focused on user-facing improvements and important technical changes.

### Release Note Categories

Use the following categories when applicable:

- **Added**: New features and capabilities.
- **Changed**: Changes to existing functionality.
- **Fixed**: Bug fixes and corrections.
- **Deprecated**: Features scheduled for removal.
- **Removed**: Features or functionality removed.
- **Security**: Security-related improvements and fixes.

Only include categories that contain relevant changes.

### Release Notes Guidelines

- Summarize meaningful changes since the previous release.
- Reference related issues and pull requests when applicable.
- Highlight breaking changes and migration requirements.
- Avoid including insignificant internal changes unless they are relevant to contributors.

## Release Process

The release process follows these steps:

1. Review changes merged into `main`.
2. Verify that the codebase is ready for release.
3. Determine the appropriate version number.
4. Prepare release notes.
5. Create an annotated Git tag.
6. Push the tag to the remote repository.
7. Create a GitHub Release using the corresponding tag.
8. Mark the release as a pre-release when applicable.
9. Publish the release.

### Creating a Release Tag

Example:

```bash
git checkout main
git pull origin main

git tag -a v1.0.0 -m "Release v1.0.0"

git push origin v1.0.0
```

### GitHub Release

GitHub Releases are used to publish versioned releases and their corresponding release notes.

Each GitHub Release must:

- Reference an existing Git tag.
- Use the corresponding version as its release title.
- Include release notes.
- Be marked as a pre-release when applicable.

## Release Policy

- Monetra follows Semantic Versioning.
- Development versions use the `0.x.x` version range.
- The first stable release is `v1.0.0`.
- Stable releases must follow the established versioning rules.
- Release tags must point to commits merged into `main`.
- Every published release must include release notes.
- Published release versions must remain immutable.
- Pre-release versions must be clearly identified.
