# Priority Levels

## Overview

Monetra uses a four-level priority system to classify issues, tasks, bugs, and feature requests.

Priority levels help determine the urgency and impact of work and support consistent task planning.

## Priority Definitions

| Priority | Name     | Description                                                      |
| -------- | -------- | ---------------------------------------------------------------- |
| P0       | Critical | Critical issues requiring immediate attention.                   |
| P1       | High     | Important issues with significant functional or user impact.     |
| P2       | Medium   | Normal development tasks, improvements, and non-critical issues. |
| P3       | Low      | Minor enhancements and tasks with limited impact or urgency.     |

## Priority Guidelines

### P0 — Critical

Reserved for critical problems that require immediate attention.

Examples:

- Critical data loss or corruption.
- Critical security vulnerabilities.
- Application functionality completely blocked by a severe issue.

### P1 — High

Used for important issues that significantly affect core functionality.

Examples:

- Incorrect balance calculations.
- Transaction recording failures.
- Major functionality not working as expected.

### P2 — Medium

Used for normal development tasks and improvements.

Examples:

- New feature implementation.
- Transaction filtering improvements.
- User experience enhancements.

### P3 — Low

Used for minor improvements that do not significantly affect core functionality.

Examples:

- Minor visual adjustments.
- Spacing and typography improvements.
- Non-essential interface enhancements.

## Priority Management

- Every actionable Issue should have an assigned priority.
- P0 should be reserved for critical situations.
- P1 should be used for high-impact issues.
- P2 should be the default priority for regular development work.
- P3 should be used for low-impact improvements.
- Priorities may be reassessed as project requirements and circumstances change.
- Priority represents urgency and impact, not a guaranteed implementation order.

## GitHub Labels

Monetra uses GitHub Labels to represent priority levels.

| Label          | Color     | Description                                        |
| -------------- | --------- | -------------------------------------------------- |
| `priority: P0` | `#B60205` | Critical priority. Requires immediate attention.   |
| `priority: P1` | `#D93F0B` | High priority. Important functionality or issues.  |
| `priority: P2` | `#FBCA04` | Medium priority. Normal development tasks.         |
| `priority: P3` | `#0E8A16` | Low priority. Minor improvements and enhancements. |
