# Development Areas

## Overview

Monetra uses area labels to categorize issues, tasks, and pull requests according to the application module or technical domain they affect.

Area labels help organize development work, improve issue filtering, and provide visibility into which parts of the project are being worked on.

## Area Definitions

| Area           | Description                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------- |
| Dashboard      | Financial overview, balance summaries, and quick insights.                                  |
| Accounts       | Account creation, editing, deletion, and balance management.                                |
| Categories     | Income and expense categories, including category management.                               |
| Transactions   | Income, expenses, transfers, and transaction history.                                       |
| Budget         | Budget creation, allocation, monitoring, and tracking.                                      |
| Reports        | Cash flow reports, spending analysis, and financial summaries.                              |
| Settings       | Application preferences, user configuration, and general settings.                          |
| Infrastructure | Build tools, CI/CD, architecture, repository configuration, and development infrastructure. |

## GitHub Labels

Monetra uses GitHub Labels to identify development areas.

| Label                  | Color     | Description                                                       |
| ---------------------- | --------- | ----------------------------------------------------------------- |
| `area: Dashboard`      | `#1D76DB` | Dashboard, financial overview, and summary.                       |
| `area: Accounts`       | `#5319E7` | Account management and balance tracking.                          |
| `area: Categories`     | `#7057FF` | Income and expense category management.                           |
| `area: Transactions`   | `#0E8A16` | Transaction recording and management.                             |
| `area: Budget`         | `#FBCA04` | Budget planning and tracking.                                     |
| `area: Reports`        | `#D93F0B` | Financial reports and analytics.                                  |
| `area: Settings`       | `#C5DEF5` | Application preferences and configuration.                        |
| `area: Infrastructure` | `#B60205` | Build tools, CI/CD, architecture, and development infrastructure. |

## Usage Guidelines

- Assign an area label to identify the primary module affected by an issue.
- Use the most relevant area label for each task.
- An issue may have multiple area labels when it affects multiple modules.
- Use `area: Infrastructure` for technical work that does not directly belong to a functional application module.
- Reassess area labels when the scope of an issue changes.

## Label Naming Convention

All area labels follow this format:

`area: <Area Name>`

Examples:

- `area: Dashboard`
- `area: Accounts`
- `area: Transactions`
- `area: Infrastructure`
