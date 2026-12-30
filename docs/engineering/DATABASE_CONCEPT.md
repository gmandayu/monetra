# Monetra Database Concept

## Overview

This document describes the conceptual data model for Monetra.

The database must support manual personal finance tracking, accurate account balances, transaction history, expense planning, and private cross-device synchronization.

This document describes logical entities and relationships. It does not define a finalized database schema or select a database provider.

## Data Design Principles

1. Financial records must remain consistent.
2. Monetary values must use precise representations.
3. Transactions must preserve their financial meaning.
4. Transfers must not be treated as income or expenses.
5. Historical records must remain traceable.
6. Data changes must be safely synchronized.
7. Backup and restore must preserve data integrity.

## Core Entities

### 1. User

Represents the owner of a private Monetra workspace.

Potential attributes:

- `id`
- `createdAt`
- `updatedAt`

Authentication credentials should be managed through the authentication system rather than stored as ordinary financial data.

### 2. Account

Represents a financial account owned by the user.

Potential attributes:

- `id`
- `userId`
- `name`
- `type`
- `currency`
- `openingBalance`
- `createdAt`
- `updatedAt`

### 3. Category

Represents a classification for income or expense transactions.

Potential attributes:

- `id`
- `userId`
- `name`
- `type`
- `createdAt`
- `updatedAt`

### 4. Transaction

Represents a recorded financial event.

Potential attributes:

- `id`
- `userId`
- `accountId`
- `categoryId`
- `type`
- `amount`
- `description`
- `transactionDate`
- `createdAt`
- `updatedAt`

Transaction types include:

- Income.
- Expense.
- Transfer.

Transfer-specific relationships may require a separate representation.

### 5. Planned Expense

Represents an upcoming expected expense.

Potential attributes:

- `id`
- `userId`
- `accountId`
- `categoryId`
- `amount`
- `description`
- `plannedDate`
- `status`
- `createdAt`
- `updatedAt`

Planned expenses must remain distinguishable from actual transactions.

### 6. Synchronization Metadata

Represents synchronization-related information.

Potential attributes:

- `id`
- `entityId`
- `entityType`
- `version`
- `syncStatus`
- `updatedAt`

The final synchronization model remains TBD.

## Entity Relationships

Conceptually:

```text
User
 ├── Accounts
 ├── Categories
 ├── Transactions
 └── Planned Expenses

Account
 ├── Transactions
 └── Planned Expenses

Category
 ├── Income Transactions
 └── Expense Transactions
```

Transfers require a relationship between source and destination accounts.

The final relational structure must preserve transfer consistency.

## Monetary Representation

Monetary values must not rely on imprecise floating-point calculations.

The selected representation must:

- Preserve exact monetary values.
- Support consistent arithmetic.
- Avoid unintended rounding.
- Define currency precision.
- Support reliable serialization and persistence.

The exact representation is defined in ADR-006.

## Transaction and Transfer Integrity

Income increases an account balance.

Expenses decrease an account balance.

Transfers decrease the source account and increase the destination account.

A transfer must not incorrectly increase or decrease the user's total owned funds.

Transaction updates and deletions must correctly reverse or recalculate their financial effects.

## Balance Calculation

Account balances must be consistent with:

- Opening balance.
- Recorded income.
- Recorded expenses.
- Transfers.
- Valid adjustments or reconciliation operations.

The final balance calculation strategy remains an architectural decision.

## Data Validation

Validate:

- Entity ownership.
- Required fields.
- Monetary values.
- Account references.
- Category references.
- Transaction types.
- Transfer relationships.
- Duplicate operations.
- Data consistency.

## Data Lifecycle

The system must consider:

- Record creation.
- Record updates.
- Record deletion.
- Historical record preservation.
- Synchronization.
- Backup.
- Restore.
- Schema migration.

## Offline and Synchronization Considerations

The data model must support:

- Local pending changes.
- Stable entity identifiers.
- Change tracking.
- Safe retries.
- Conflict detection.
- Synchronization recovery.

The exact mechanisms remain TBD.

## Database Technology

Database provider, engine, schema implementation, indexing, and migration tooling have not yet been selected.

These decisions should be documented through ADRs before implementation.

## Related Architecture Decisions

- ADR-005: Local Persistence and Database.
- ADR-006: Monetary Value Representation.
- ADR-007: Transfer and Ledger Model.
- ADR-008: Data Migration Strategy.
- ADR-014: Authentication, Account Recovery, and Cloud Synchronization.
- ADR-018: Entity Identifier Strategy.
