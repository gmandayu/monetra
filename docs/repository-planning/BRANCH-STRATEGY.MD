# Branch Strategy

## 1. Overview

Monetra uses a two-main-branch workflow with short-lived working branches.

The strategy is designed to maintain a stable production branch, provide a dedicated integration branch, and keep development changes organized.

### Main Branches

| Branch        | Purpose                                    |
| ------------- | ------------------------------------------ |
| `main`        | Stable production-ready code               |
| `development` | Integration branch for ongoing development |

---

## 2. Working Branches

Working branches are created from `development`, except `hotfix/*`, which is created from `main`.

| Branch Pattern | Purpose                                          | Example                        |
| -------------- | ------------------------------------------------ | ------------------------------ |
| `feature/*`    | Develop new features                             | `feature/transaction-form`     |
| `fix/*`        | Fix non-critical bugs                            | `fix/transaction-validation`   |
| `hotfix/*`     | Fix critical production issues                   | `hotfix/balance-calculation`   |
| `release/*`    | Prepare a production release                     | `release/1.0.0`                |
| `chore/*`      | Maintenance and configuration                    | `chore/update-dependencies`    |
| `docs/*`       | Documentation changes                            | `docs/update-readme`           |
| `refactor/*`   | Improve code structure without changing behavior | `refactor/transaction-service` |
| `test/*`       | Add or update tests                              | `test/transaction-service`     |

### Branch Naming Rules

- Use lowercase letters.
- Separate words with hyphens.
- Use descriptive names.
- Avoid spaces and special characters.
- Keep branch names concise and specific.
- Delete working branches after successful merging.

### Branch Creation

| Branch Type  | Source Branch |
| ------------ | ------------- |
| `feature/*`  | `development` |
| `fix/*`      | `development` |
| `hotfix/*`   | `main`        |
| `release/*`  | `development` |
| `chore/*`    | `development` |
| `docs/*`     | `development` |
| `refactor/*` | `development` |
| `test/*`     | `development` |

---

## 3. Branch Workflow

### Feature Development

1. Create a working branch from `development`.
2. Implement the changes.
3. Commit changes using Conventional Commits.
4. Push the working branch.
5. Open a Pull Request targeting `development`.
6. Complete required checks.
7. Merge the Pull Request.
8. Delete the working branch.

### Release Preparation

1. Create a `release/*` branch from `development`.
2. Perform release preparation and stabilization.
3. Fix release-related issues within the release branch.
4. Open a Pull Request targeting `main`.
5. Complete required checks.
6. Merge the release branch into `main`.
7. Merge the release changes back into `development`.
8. Create a version tag.
9. Delete the release branch.

### Hotfix

1. Create a `hotfix/*` branch from `main`.
2. Implement the critical production fix.
3. Open a Pull Request targeting `main`.
4. Complete required checks.
5. Merge the hotfix into `main`.
6. Merge or cherry-pick the hotfix changes into `development`.
7. Delete the hotfix branch.

---

## 4. Pull Request Targets

| Source Branch | Target Branch |
| ------------- | ------------- |
| `feature/*`   | `development` |
| `fix/*`       | `development` |
| `chore/*`     | `development` |
| `docs/*`      | `development` |
| `refactor/*`  | `development` |
| `test/*`      | `development` |
| `release/*`   | `main`        |
| `hotfix/*`    | `main`        |

Release and hotfix changes must also be synchronized back into `development`.

---

## 5. Branch Protection

Branch protection is managed through GitHub Rulesets.

### Main Branch

Ruleset: `Protect Main`

| Protection Rule        | Configuration |
| ---------------------- | ------------- |
| Enforcement status     | Active        |
| Target branch          | `main`        |
| Restrict deletions     | Enabled       |
| Block force pushes     | Enabled       |
| Require Pull Request   | Enabled       |
| Required approvals     | 0             |
| Required status checks | Deferred      |

### Development Branch

Ruleset: `Protect Development`

| Protection Rule        | Configuration |
| ---------------------- | ------------- |
| Enforcement status     | Active        |
| Target branch          | `development` |
| Restrict deletions     | Enabled       |
| Block force pushes     | Enabled       |
| Require Pull Request   | Enabled       |
| Required approvals     | 0             |
| Required status checks | Enabled       |

### Review Policy

Monetra currently has a solo maintainer.

Therefore:

- Pull Requests are required.
- Required approving reviews are set to zero.
- Automated status checks are used to validate changes.
- Self-approval is not required.

Review requirements may be updated when additional maintainers join the project.

---

## 6. Merge Policy

- All changes to protected branches must go through Pull Requests.
- Direct pushes to protected branches are not permitted.
- Force pushes are prohibited.
- Protected branches cannot be deleted.
- Working branches should be deleted after merging.
- Release and hotfix changes must remain synchronized between `main` and `development`.

---

## 7. Branch Lifecycle

```text
feature/* ───────┐
fix/* ───────────┤
chore/* ─────────┤
docs/* ──────────┼──> development
refactor/* ──────┤         │
test/* ──────────┘         │
                           ▼
                       release/*
                           │
                           ▼
                          main

hotfix/* ─────────────────> main
   │
   └──────────────────────> development
```

---

## 8. Related Documentation

- Repository Planning
- Git Configuration
- Pull Request & Merge Strategy
- Commit Convention
