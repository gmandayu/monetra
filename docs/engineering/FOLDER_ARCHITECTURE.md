# Monetra Folder Architecture

## Overview

Monetra uses a pnpm monorepo to organize multiple applications and shared packages in one repository.

The structure separates platform-specific applications from reusable business logic and project documentation.

## Root Structure

```text
monetra/
├── apps/
│   ├── web/
│   └── mobile/
├── packages/
├── docs/
│   ├── product/
│   ├── architecture/
│   └── engineering/
├── .github/
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── .editorconfig
├── .prettierrc
├── .prettierignore
├── .gitignore
├── README.md
├── CONTRIBUTING.md
├── ROADMAP.md
├── CHANGELOG.md
└── LICENSE
```

This structure represents the intended repository organization. Additional configuration files may exist as the project evolves.

## Applications

### apps/web

Contains the browser and Progressive Web App implementation.

Responsibilities:

- Web user interface.
- Browser-specific functionality.
- Responsive layouts.
- PWA functionality.
- Web application routing.
- Web-specific integration.

### apps/mobile

Contains the React Native and Expo mobile implementation.

Responsibilities:

- Native mobile user interface.
- Mobile navigation.
- Platform-specific integrations.
- Mobile application configuration.
- Mobile-specific interaction behavior.

## Shared Packages

The `packages/` directory contains reusable modules shared across applications.

Potential package boundaries include:

- `packages/domain` — Financial entities and business rules.
- `packages/shared` — General shared utilities and types.
- `packages/api` — API contracts and client logic.
- `packages/validation` — Shared input and data validation.

These are proposed package boundaries, not confirmed package implementations.

Shared packages should:

- Avoid platform-specific dependencies unless explicitly intended.
- Have clear responsibilities.
- Expose stable public interfaces.
- Avoid circular dependencies.

## Documentation

The `docs/` directory contains project documentation.

- `docs/product/` — Product vision, research, scope, requirements, roadmap, and backlog.
- `docs/architecture/` — System architecture and technical design.
- `docs/engineering/` — Engineering standards and workflows.
- `docs/adr/` — Architecture Decision Records.

## GitHub Configuration

The `.github/` directory contains repository automation and collaboration configuration, such as:

- Issue templates.
- Pull request templates.
- GitHub Actions workflows.
- Repository-specific configuration.

## Dependency Management

- Use pnpm as the package manager.
- Manage workspace dependencies through pnpm workspaces.
- Keep application-specific dependencies inside their respective applications.
- Place shared dependencies in the appropriate workspace package.
- Avoid unnecessary dependency duplication.

## Architecture Principles

1. Keep applications independent in presentation and platform-specific behavior.
2. Share domain logic where practical.
3. Keep financial calculations reusable and testable.
4. Avoid unnecessary cross-package dependencies.
5. Maintain clear package boundaries.
6. Keep documentation close to the project structure it describes.

## Maintenance

Folder structure should evolve when necessary, but changes must preserve clear responsibilities and avoid unnecessary complexity.
