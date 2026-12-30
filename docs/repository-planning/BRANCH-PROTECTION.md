# Branch Protection

Monetra uses GitHub Repository Rulesets to protect important branches, enforce pull request workflows, and prevent accidental changes to critical branches.

## 1. Protection Strategy

Two independent rulesets are used to protect the main development branches.

| Ruleset             | Target Branch | Enforcement |
| ------------------- | ------------- | ----------- |
| Protect Main        | `main`        | Active      |
| Protect Development | `development` | Active      |

## 2. Protect Main

**Ruleset Name:** `Protect Main`

**Target Branches:** `main`

**Enforcement Status:** Active

### Rules

- [x] Restrict deletions
- [x] Block force pushes
- [x] Require a pull request before merging
- [ ] Require approvals — N/A for solo maintainer
- [ ] Require status checks — Deferred

### Policy

- Direct changes to `main` are not permitted.
- All changes must go through pull requests.
- Force pushes are prohibited.
- Branch deletion is prohibited.
- Required status checks will be introduced when the production CI pipeline is ready.

## 3. Protect Development

**Ruleset Name:** `Protect Development`

**Target Branches:** `development`

**Enforcement Status:** Active

### Rules

- [x] Restrict deletions
- [x] Block force pushes
- [x] Require a pull request before merging
- [ ] Require approvals — N/A for solo maintainer
- [x] Require status checks

### Policy

- Direct changes to `development` are not permitted.
- All changes must go through pull requests.
- Force pushes are prohibited.
- Branch deletion is prohibited.
- Required CI status checks must pass before merging.

## 4. Review Policy

Monetra currently operates with a solo maintainer.

Therefore:

- Required approvals are not enforced.
- Pull requests remain mandatory.
- Automated status checks provide an additional quality gate.
- Review requirements may be updated when additional maintainers join the project.

## 5. Administrator Bypass

- [x] No administrator bypass configured.

All repository contributors, including administrators, are expected to follow the configured branch protection rules.

## 6. Maintenance

Branch protection rulesets should be reviewed whenever:

- New CI workflows are introduced.
- Branching strategies change.
- Additional maintainers join the project.
- Production deployment requirements change.

## 7. Checklist

- [x] Protect `main`
- [x] Protect `development`
- [x] Require Pull Request
- [x] Require Review — N/A for solo maintainer (0 required approvals)
- [ ] Require Status Check — `main`: Deferred
- [x] Require Status Check — `development`: Configured
- [x] Prevent Force Push
- [x] Prevent Branch Deletion
- [x] Use GitHub Repository Rulesets
- [x] Disable Administrator Bypass
