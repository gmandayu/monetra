# Commit Convention

This document defines the commit message standards used in the Monetra repository.

The goal is to maintain a consistent, readable, and meaningful commit history.

## 1. Commit Message Format

All commit messages must follow this structure:

```text
<type>: <subject>

Why:
Explain why this change is needed.

What Changed:
- Describe the changes made.

Testing:
- Describe how the changes were tested.

References:
- Related issue or PR (optional).
```

**Components:**

- `type`: Category of the change.
- `subject`: Brief summary of the change.
- `Why`: Explains the motivation behind the change.
- `What Changed`: Describes the modifications.
- `Testing`: Describes the verification performed.
- `References`: Links related issues or pull requests.

The extended description is optional for small and straightforward changes.

## 2. Commit Types

Use one of the following commit types:

| Type       | Description                           | Example                               |
| ---------- | ------------------------------------- | ------------------------------------- |
| `feat`     | Introduce a new feature               | `feat: add user authentication`       |
| `fix`      | Fix a bug                             | `fix: resolve connection timeout`     |
| `refactor` | Refactor existing code                | `refactor: simplify database queries` |
| `perf`     | Improve performance                   | `perf: optimize database queries`     |
| `docs`     | Documentation changes                 | `docs: update installation guide`     |
| `test`     | Add or update tests                   | `test: add authentication tests`      |
| `build`    | Build system changes                  | `build: update dependencies`          |
| `ci`       | CI/CD configuration changes           | `ci: add automated testing`           |
| `chore`    | Maintenance and miscellaneous changes | `chore: update dependencies`          |
| `security` | Security improvements                 | `security: improve authentication`    |
| `revert`   | Revert a previous commit              | `revert: remove login changes`        |

## 3. Scope

Scopes are not allowed.

All commit messages must use the following format:

```text
<type>: <subject>
```

Do not include a scope between the type and subject.

Examples:

```text
feat: add user authentication
fix: resolve connection timeout
refactor: simplify database queries
docs: update API documentation
```

## 4. Subject Guidelines

Commit subjects must follow these rules:

1. Use English.
2. Use lowercase letters.
3. Use imperative mood (e.g., `add`, `fix`, `update`).
4. Keep the description concise and meaningful.
5. Do not end the subject with a period.
6. Do not use emojis.
7. Do not include scopes.
8. Use one primary commit type per commit.

## 5. Extended Description

For commits involving meaningful changes, provide an extended description.

### Why

Explain the reason or problem that motivated the change.

### What Changed

List the important modifications introduced by the commit.

### Testing

Describe the tests or verification performed.

### References

Include related issue numbers or pull request references when applicable.

The extended description may be omitted for small and straightforward changes.

## 6. Examples

### Feature

```text
feat: add user authentication

Why:
Users need a secure way to access the application.

What Changed:
- Added login functionality.
- Implemented authentication handling.

Testing:
- Verified successful login.
- Verified invalid credentials handling.

References:
- Related to #12
```

### Bug Fix

```text
fix: resolve connection timeout

Why:
Redis connections occasionally timed out during application startup.

What Changed:
- Improved Redis connection handling.
- Added connection retry mechanism.

Testing:
- Verified Redis connectivity.
- Confirmed application startup.
```

### Documentation

```text
docs: add pull request template

Why:
Standardize pull request descriptions across the repository.

What Changed:
- Added pull request description template.
- Defined standard sections for PR descriptions.

Testing:
- Verified template availability on GitHub.
```

## 7. Important Notes

- Use one primary commit type per commit.
- Do not use emojis in commit messages.
- Do not use scopes.
- Avoid vague descriptions such as `update`, `changes`, or `fix stuff`.
- Keep commits focused on a single logical change whenever possible.
- Do not include unnecessary extended descriptions.
- Ensure the commit type accurately represents the change.

Following these conventions helps maintain a clean and consistent commit history across the Monetra repository.
