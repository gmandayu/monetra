# Contributing to Monetra

Thank you for your interest in contributing to Monetra.

This document provides guidelines for contributing to the project, including development workflow, coding standards, commit conventions, and pull request procedures.

## 1. Getting Started

Before contributing, make sure you have the required development tools installed:

- Node.js (LTS)
- pnpm
- Git

Clone the repository:

```bash
git clone <repository-url>
cd monetra
```

Install project dependencies:

```bash
pnpm install
```

Check the root `package.json` for available development scripts.

## 2. Development Workflow

Monetra uses Git for version control and follows a branch-based development workflow.

### Branches

| Branch        | Purpose                                     |
| ------------- | ------------------------------------------- |
| `main`        | Stable and release-ready code.              |
| `development` | Integration branch for ongoing development. |

### Feature Branches

Create a dedicated branch for each feature, fix, or maintenance task.

Recommended naming conventions:

| Prefix      | Purpose            | Example                       |
| ----------- | ------------------ | ----------------------------- |
| `feat/`     | New feature        | `feat/transaction-management` |
| `fix/`      | Bug fix            | `fix/balance-calculation`     |
| `docs/`     | Documentation      | `docs/update-readme`          |
| `refactor/` | Code restructuring | `refactor/account-service`    |
| `test/`     | Tests              | `test/transaction-validation` |
| `chore/`    | Maintenance        | `chore/update-dependencies`   |

Example:

```bash
git switch development
git pull origin development
git switch -c feat/transaction-management
```

When the work is complete, push the branch and open a pull request targeting `development`, following the repository's branch protection rules.

## 3. Commit Convention

Monetra follows Conventional Commits.

Format:

```text
<type>(<scope>): <description>
```

Common commit types:

| Type       | Purpose                                        |
| ---------- | ---------------------------------------------- |
| `feat`     | Introduce a new feature.                       |
| `fix`      | Fix a bug.                                     |
| `docs`     | Add or update documentation.                   |
| `style`    | Formatting changes without affecting behavior. |
| `refactor` | Restructure code without changing behavior.    |
| `test`     | Add or update tests.                           |
| `chore`    | Maintenance and tooling changes.               |
| `build`    | Build system or dependency changes.            |
| `ci`       | CI/CD configuration changes.                   |

Examples:

```text
feat(transaction): add manual expense entry
fix(account): correct balance calculation
docs(product): update product requirements
chore(deps): update dependencies
```

Commit messages should be concise, descriptive, and written in the imperative mood.

## 4. Coding Standards

Contributions should follow the project's established coding conventions.

General guidelines:

- Use TypeScript for application code.
- Follow the existing folder and module structure.
- Keep components and modules focused on clear responsibilities.
- Prefer reusable code when it improves maintainability.
- Avoid unnecessary dependencies.
- Handle errors explicitly.
- Validate user input before changing financial records.
- Avoid exposing sensitive financial information.
- Keep financial calculations predictable and testable.

Use the repository's configured formatting and linting tools.

Before submitting changes, run the applicable checks available in the root `package.json`.

## 5. Financial Data Integrity

Because Monetra handles personal financial records, data integrity is a core requirement.

Contributions involving financial data must:

- Preserve accurate account balances.
- Handle income, expenses, and transfers consistently.
- Avoid duplicate or unintended transactions.
- Define how edits and deletions affect balances.
- Handle offline changes and synchronization safely when applicable.
- Include focused tests for financial calculations and data changes.

Financial calculations must not rely on imprecise floating-point arithmetic for monetary values.

## 6. Documentation

Documentation should be updated whenever a contribution changes relevant product behavior, architecture, development processes, or project decisions.

This includes:

- Product requirements and scope.
- Architecture documentation.
- Engineering guidelines.
- Architecture Decision Records (ADRs).
- README and other repository documentation.

Documentation should reflect implemented behavior and verified decisions.

## 7. Pull Request Guidelines

Before opening a pull request:

- Ensure the changes address the intended task.
- Run applicable formatting, linting, and tests.
- Review the changes for unintended modifications.
- Update relevant documentation.
- Confirm that no secrets or sensitive information are included.

A pull request should:

- Have a clear and descriptive title.
- Explain the purpose of the changes.
- Summarize important implementation details.
- Include testing or verification information.
- Reference related issues or tasks when applicable.

Keep pull requests focused on a single logical change whenever possible.

## 8. Security and Privacy

Never commit:

- API keys or access tokens.
- Passwords or credentials.
- Private financial records.
- Personal or sensitive user information.
- Environment files containing secrets.

Report security vulnerabilities privately rather than disclosing exploitable details publicly.

## 9. Questions and Contributions

For questions, suggestions, or discussions about Monetra, use the repository's available issue or discussion channels.

Thank you for helping improve Monetra.
