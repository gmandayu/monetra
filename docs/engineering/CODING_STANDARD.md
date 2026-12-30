# Monetra Coding Standard

## Overview

This document defines coding conventions and engineering practices used across the Monetra repository.

The goal is to maintain readable, consistent, maintainable, and reliable code across web, mobile, and shared packages.

## Technology Stack

| Area             | Technology   |
| ---------------- | ------------ |
| Language         | TypeScript   |
| Web              | React        |
| Mobile           | React Native |
| Mobile Framework | Expo         |
| Package Manager  | pnpm         |
| Repository       | Monorepo     |
| Formatting       | Prettier     |

Additional tools may be introduced when required.

## General Principles

- Write clear and readable code.
- Prefer simple solutions over unnecessary abstraction.
- Keep functions and components focused.
- Avoid duplicated business logic.
- Use explicit types.
- Handle errors intentionally.
- Avoid unnecessary dependencies.
- Keep platform-specific behavior within the appropriate application.
- Reuse shared logic when it is practical.

## TypeScript

- Use TypeScript for application and shared package code.
- Prefer explicit types for public interfaces.
- Avoid `any` unless there is a justified reason.
- Use `unknown` when the type is not known.
- Prefer type-safe function parameters and return values.
- Use strict compiler settings where practical.
- Avoid unnecessary type assertions.

## Naming Conventions

| Element    | Convention                            | Example                |
| ---------- | ------------------------------------- | ---------------------- |
| Variables  | camelCase                             | `accountBalance`       |
| Functions  | camelCase                             | `calculateBalance`     |
| Components | PascalCase                            | `TransactionForm`      |
| Types      | PascalCase                            | `Transaction`          |
| Interfaces | PascalCase                            | `Account`              |
| Constants  | UPPER_SNAKE_CASE when appropriate     | `DEFAULT_CURRENCY`     |
| Files      | Follow established project convention | `transaction-form.tsx` |

File naming conventions should remain consistent within each package.

## React and React Native

- Prefer functional components.
- Use hooks for component state and lifecycle behavior.
- Keep components focused on a single responsibility.
- Extract reusable logic into hooks or shared modules when appropriate.
- Avoid unnecessary component complexity.
- Handle loading, empty, error, and success states.
- Keep platform-specific UI behavior within the appropriate application.

## Code Formatting

Prettier is used to maintain consistent code formatting.

Formatting should be applied before committing changes.

Repository formatting configuration is the source of truth for:

- Indentation.
- Quotes.
- Semicolons.
- Trailing commas.
- Line width.
- Other formatting rules.

## Error Handling

- Handle expected failures explicitly.
- Avoid silently ignoring errors.
- Provide useful error messages.
- Do not expose sensitive information in error messages.
- Preserve data integrity when operations fail.
- Handle asynchronous failures appropriately.

## Financial Data Rules

Financial calculations require particular care.

- Do not use imprecise floating-point arithmetic for monetary values.
- Use a documented precise monetary representation.
- Keep financial calculations independent from UI components.
- Validate transaction amounts.
- Maintain consistent account balance calculations.
- Handle transfers without incorrectly changing total owned funds.
- Test transaction creation, modification, deletion, and reconciliation.
- Distinguish actual transactions from planned expenses and projections.

The final monetary representation is defined through an Architecture Decision Record.

## Testing

Code should include appropriate tests for its behavior.

Priority areas:

- Financial calculations.
- Transaction validation.
- Account balance updates.
- Transfer operations.
- Data persistence.
- Synchronization.
- Offline behavior.
- Error handling.

## Documentation

- Document complex business rules.
- Update relevant documentation when architecture or behavior changes.
- Keep examples consistent with actual implementation.
- Do not document planned functionality as implemented functionality.

## Code Review

Changes should be reviewed for:

- Correctness.
- Readability.
- Maintainability.
- Financial data integrity.
- Security and privacy.
- Test coverage.
- Documentation consistency.
