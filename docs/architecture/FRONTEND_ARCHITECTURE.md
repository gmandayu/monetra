# Frontend Architecture

## Overview

Monetra uses a shared monorepo to maintain its web and mobile applications.

The frontend architecture separates platform-specific presentation and interaction from reusable business logic, domain models, and shared utilities.

## Applications

### Web Application

- Framework: React
- Language: TypeScript
- Platform: Browser and Progressive Web App (PWA)

Responsibilities:

- Provide the primary browser-based financial tracking experience.
- Support responsive layouts.
- Support installable PWA capabilities.
- Support offline transaction entry.
- Communicate with the backend service for synchronization.

### Mobile Application

- Framework: React Native
- Platform: Expo
- Language: TypeScript

Responsibilities:

- Provide a native mobile financial tracking experience.
- Reuse shared domain logic where practical.
- Support offline transaction entry.
- Synchronize financial records with the backend service.

## Shared Packages

The monorepo uses shared packages to avoid unnecessary duplication.

Potential responsibilities include:

- Domain models and types.
- Financial calculation logic.
- Transaction validation.
- Date and currency utilities.
- API contracts and client logic.
- Shared business rules.

Platform-specific UI components remain within their respective applications unless reuse is practical and appropriate.

## Architectural Layers

The frontend should separate responsibilities into the following layers:

1. **Presentation Layer** — Screens, layouts, and UI components.
2. **Application Layer** — User actions and application workflows.
3. **Domain Layer** — Financial entities, business rules, and calculations.
4. **Data Layer** — Local persistence, API communication, and synchronization.

Dependencies should flow toward domain logic rather than making domain logic depend on platform-specific UI.

## State Management

Application state should be separated by responsibility:

- UI state.
- Domain state.
- Persisted local data.
- Remote synchronization state.

The state management library has not yet been selected.

## Offline-First Behavior

The frontend must support transaction entry without an active internet connection.

Expected behavior:

- Preserve local changes.
- Track pending synchronization.
- Synchronize when connectivity returns.
- Communicate synchronization status.
- Handle failures and retries.
- Avoid silently duplicating or losing financial records.

The final local persistence and synchronization mechanisms will be defined through Architecture Decision Records.

## Financial Data Integrity

Financial calculations must use precise monetary representations.

Business logic should be testable independently from UI components.

Transactions, transfers, and balance changes must follow consistent domain rules.

## Testing

Frontend testing should cover:

- Domain and financial calculations.
- Input validation.
- Application workflows.
- Component behavior.
- Offline behavior.
- Synchronization states.
- Responsive behavior and accessibility.

## Open Decisions

- State management solution.
- UI component strategy.
- Styling solution.
- Local persistence technology.
- API client strategy.
- Testing framework.
- Shared package boundaries.
