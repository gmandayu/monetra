# Monetra

> Every transaction matters.

Monetra is a personal finance tracker that helps individuals manually record transactions, monitor cash flow, reconcile balances, and plan upcoming expenses with clarity and control.

## Overview

Monetra is designed to help individuals understand and manage their personal finances through intentional, manual financial recording.

It provides a practical way to track income, expenses, transfers, and account balances while maintaining accurate financial records. By combining historical spending patterns with planned expenses, Monetra also helps users explore how their financial decisions may affect future cash flow.

## Key Features

- **Transaction Tracking** — Record and organize income, expenses, and transfers manually.
- **Account Management** — Manage financial accounts and monitor their balances.
- **Cash Flow Monitoring** — Understand how money moves in and out over time.
- **Balance Reconciliation** — Compare recorded balances against actual balances.
- **Expense Planning** — Record upcoming expenses and understand their potential impact.
- **Financial Overview** — Review financial activity and understand your overall financial position.
- **Cash Flow Projections** — Explore estimated future cash flow using planned expenses and historical spending patterns.

_Features are subject to change as development progresses._

## Platforms

Monetra is being developed for:

- **Web** — Built with React and TypeScript.
- **Mobile** — Built with React Native and Expo.

The product is intended to provide access to the same private personal finance workspace across supported devices.

## Project Structure

```text
monetra/
├── apps/
│   ├── web/
│   └── mobile/
├── packages/
├── docs/
│   └── product/
│       ├── PRODUCT_IDENTITY.md
│       └── PRODUCT_PHILOSOPHY.md
├── README.md
└── package.json
```

The repository structure may evolve as the application architecture develops.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS)
- pnpm

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd monetra
```

Install dependencies:

```bash
pnpm install
```

### Development

Available development commands depend on the workspace scripts configured in the repository.

For example:

```bash
pnpm dev
```

Check the root `package.json` for the currently available scripts.

## Documentation

Project documentation is maintained in the `docs/` directory.

| Document                                                 | Description                                         |
| -------------------------------------------------------- | --------------------------------------------------- |
| [Product Identity](docs/product/PRODUCT_IDENTITY.md)     | Product overview, branding, and brand personality.  |
| [Product Philosophy](docs/product/PRODUCT_PHILOSOPHY.md) | Core philosophy and product development principles. |

Additional architecture, engineering, and decision records will be documented as the project progresses.

## Product Principles

Monetra follows these principles:

- **Accuracy first** — Financial records and balances must remain consistent.
- **Practical recording** — Routine financial entry should be clear and efficient.
- **Privacy by design** — Personal financial data should remain private.
- **Transparent projections** — Estimates must be distinguishable from actual financial activity.
- **Reliable synchronization** — Financial records should remain consistent across supported devices.
- **Focused scope** — Prioritize essential personal finance workflows before expanding into broader features.

## Scope Boundaries

The initial product scope focuses on individual personal finance tracking.

The following are outside the current MVP scope:

- Bank account integrations.
- Payment execution.
- Shared wallets and multi-user workspaces.
- Investment tracking.
- AI-powered financial features.

These may be reconsidered as future product opportunities.

## Development Status

Monetra is currently in its planning and early development phase.

The initial development focus is:

1. Establish a maintainable monorepo.
2. Define frontend and backend architecture.
3. Establish financial data models and calculation rules.
4. Implement reliable transaction and account management.
5. Build cash-flow summaries and expense planning.
6. Establish private cross-device synchronization.
7. Verify offline behavior, backup, and restoration.
8. Prepare a stable Version 1 release.

## License

The project license has not yet been selected.

Until a license is added to the repository, no open-source usage or redistribution permissions should be assumed.
