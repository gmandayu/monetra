# Repository Planning

This document records the repository decisions and tasks for the **0.8 Repository Planning** phase.

## 1. Repository Configuration

| Item                  | Status  | Decision / Notes                                                                     |
| --------------------- | ------- | ------------------------------------------------------------------------------------ |
| Repository visibility | Done    | Public                                                                               |
| Default branch        | Done    | `main`                                                                               |
| Branch strategy       | Pending | Not officially defined yet                                                           |
| GitHub Labels         | Done    | Labels have been created on GitHub                                                   |
| Milestones            | Pending | Milestone proposals are documented here; GitHub milestones have not been created yet |
| Issue Templates       | Done    | Starter templates are available in `.github/ISSUE_TEMPLATE/`                         |
| Pull Request Template | Done    | Template is available in `.github/pull_request_template.md`                          |
| CODEOWNERS            | Done    | `* @gmandayu` is configured as the default owner                                     |
| Security Policy       | Pending | A private vulnerability reporting channel must be configured and actively monitored  |

## 2. Milestone Proposal

The following milestones are initial proposals. Their names, scope, and target dates can be adjusted before they are created on GitHub.

### M0 — 0.8 Repository Planning

**Goal:** Establish repository configuration and governance to prepare the repository for development.

**Scope:**

- [x] Set repository visibility to Public.
- [x] Set the default branch to `main`.
- [x] Create GitHub Labels.
- [x] Prepare Issue Templates.
- [x] Prepare the Pull Request Template.
- [x] Configure CODEOWNERS.
- [ ] Define and document the branch strategy.
- [ ] Finalize the Security Policy with a private vulnerability reporting channel.
- [ ] Create the 0.8 milestone on GitHub.

**Completion Criteria:**

- Core repository settings have been configured and verified.
- Branching and pull request workflows are documented.
- Issues and pull requests use the provided templates.
- CODEOWNERS points to the correct owner.
- The Security Policy provides a private vulnerability reporting channel.
- The GitHub milestone has been created and related issues can be assigned to it.

**Target Date:** TBD

### M1 — 0.9 Architecture Foundation

**Goal:** Establish foundational architecture decisions before implementing core features.

**Proposed Scope:**

- Review and finalize foundational ADRs.
- Ensure architecture decisions are consistent with the repository structure.
- Prepare the foundation for implementation and testing.

**Target Date:** TBD

### M2 — 1.0 Core Implementation

**Goal:** Implement the application foundation and core workflows based on approved ADRs.

**Proposed Scope:**

- Implement the application structure and feature architecture.
- Implement state management and persistence.
- Implement core application workflows.
- Add tests for primary application behavior.

**Target Date:** TBD

### M3 — 1.1 Quality and Hardening

**Goal:** Improve application quality, stability, security, and accessibility.

**Proposed Scope:**

- Expand automated test coverage.
- Implement error handling and logging.
- Perform performance and accessibility assessments.
- Review dependencies and security.

**Target Date:** TBD

### M4 — 1.2 Release Preparation

**Goal:** Prepare the application for release.

**Proposed Scope:**

- Finalize user and developer documentation.
- Validate build and deployment processes.
- Review backup, restore, and migration procedures where applicable.
- Perform final regression testing and prepare release notes.

**Target Date:** TBD

## 3. Notes

- `Done` means the item has been configured or completed based on confirmed information.
- `Pending` means the item still requires a decision, implementation, or verification.
- This document serves as a work plan; documenting a milestone does not automatically create it on GitHub.
- Do not assume Code Owner approval is mandatory simply because a `CODEOWNERS` file exists. This requirement must be enabled separately through branch protection or repository rulesets.
- Since the repository is public, ensure that no secrets, tokens, credentials, or private data are exposed in the repository or its commit history.
