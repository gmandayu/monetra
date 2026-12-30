# Monetra Git Strategy

## Overview

Monetra uses Git for version control and GitHub for repository collaboration and change management.

The workflow aims to maintain a stable main branch, controlled integration, and traceable development history.

## Main Branches

### main

The `main` branch represents stable, release-ready code.

- Contains approved and verified changes.
- Should remain stable.
- Receives changes through the established integration process.

### development

The `development` branch is the primary integration branch.

- Receives completed feature and fix branches.
- Contains changes prepared for the next release.
- Should pass required automated checks.

## Supporting Branches

| Branch Type   | Prefix      | Purpose               |
| ------------- | ----------- | --------------------- |
| Feature       | `feat/`     | New functionality     |
| Fix           | `fix/`      | Bug fixes             |
| Documentation | `docs/`     | Documentation changes |
| Refactor      | `refactor/` | Code restructuring    |
| Test          | `test/`     | Testing changes       |
| Chore         | `chore/`    | Maintenance tasks     |

Examples:

```text
feat/transaction-management
fix/balance-calculation
docs/product-requirements
refactor/account-domain
test/transaction-validation
chore/update-dependencies
```

## Development Workflow

1. Start from the latest `development` branch.
2. Create a dedicated branch for the task.
3. Implement the changes.
4. Run relevant formatting, tests, and checks.
5. Commit changes using Conventional Commits.
6. Push the branch to GitHub.
7. Open a Pull Request targeting `development`.
8. Address review feedback.
9. Merge after required checks and approvals.

## Release Workflow

1. Verify the changes integrated into `development`.
2. Complete release testing.
3. Prepare the release changes.
4. Merge approved release changes into `main`.
5. Create a version tag.
6. Update the changelog.
7. Verify the deployed release.

The exact release procedure may evolve as the project matures.

## Commit Convention

Monetra follows Conventional Commits.

Format:

```text
<type>(<scope>): <description>
```

Common types:

| Type       | Purpose                  |
| ---------- | ------------------------ |
| `feat`     | Add functionality        |
| `fix`      | Fix a bug                |
| `docs`     | Documentation changes    |
| `style`    | Formatting changes       |
| `refactor` | Code restructuring       |
| `test`     | Add or update tests      |
| `chore`    | Maintenance              |
| `build`    | Build system changes     |
| `ci`       | CI configuration changes |

Examples:

```text
feat(transaction): add expense recording
fix(account): correct balance calculation
docs(product): add product documentation
refactor(domain): simplify transaction logic
test(transaction): add validation tests
chore(deps): update dependencies
```

## Pull Request Guidelines

Pull Requests should:

- Have a clear title.
- Explain the purpose of the changes.
- Reference related issues when applicable.
- Include relevant tests.
- Include screenshots for meaningful UI changes.
- Update documentation when necessary.
- Avoid unrelated changes.

## Branch Protection

The `main` branch should have appropriate protection.

Recommended controls:

- Require Pull Requests.
- Require successful status checks.
- Restrict direct pushes.
- Require appropriate review before merging.

Actual protection settings are managed through GitHub repository configuration.

## Commit Quality

- Keep commits focused.
- Use descriptive messages.
- Avoid committing generated or temporary files unnecessarily.
- Never commit secrets.
- Do not rewrite shared branch history without an agreed reason.

## Git Workflow Principles

1. Keep `main` stable.
2. Integrate development work through `development`.
3. Use dedicated branches for tasks.
4. Keep commit history understandable.
5. Review changes before merging.
6. Keep repository documentation consistent with actual workflows.
