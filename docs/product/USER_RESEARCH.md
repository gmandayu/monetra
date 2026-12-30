# User Research

## 1. Research Scope

### Research Objective

Understand the target users of Monetra, identify their financial management needs, and define the expected experience when using the product.

The research focuses on:

- User personas and financial management context.
- User pain points and motivations.
- User expectations.
- Jobs To Be Done (JTBD).
- Empathy mapping.
- User journey and customer journey.
- User feedback and validation strategy.

### Research Status

This document establishes initial user research hypotheses based on the product owner's stated target user and agreed MVP scope.

These hypotheses are not validated user research findings. Additional interviews and usability testing are required before treating them as representative of the target market.

---

## 2. User Persona

### Primary Persona Hypothesis

**Personal Finance Recorder**

A person who wants an accurate, manually maintained view of their personal finances.

#### Needs

- Enter income, expenses, and transfers without friction.
- See reliable account balances and cash flow.
- Reconcile financial records against actual balances.
- Plan upcoming monthly expenses.
- Understand how historical spending affects future cash flow.

#### Context

- Uses Monetra through a browser and installed PWA.
- Accesses the application across two devices.
- Expects the same private financial records to be available on both devices.
- Prefers practical manual financial recording.

#### Pain Points to Validate

- Manual transaction entry can feel tedious.
- Financial records can drift from actual account balances.
- It can be difficult to anticipate future cash flow from scattered transaction history.
- Separate device records can create uncertainty about which version is current.
- Financial applications can raise privacy concerns.

#### Success Criteria

- Can correct financial records when necessary.
- Understands actual versus projected cash flow.
- Can reconcile recorded balances against actual balances.
- Trusts that changes appear consistently across devices.
- Can plan upcoming expenses with greater confidence.

#### Research Status

Hypothesis derived from the product owner's stated target user and needs.

Additional user interviews are required before treating this persona as representative research.

---

## 3. User Pain Points

### Pain Point Hypotheses

| Pain Point                         | Description                                                                             | Product Opportunity                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Tedious transaction entry          | Manual recording can take enough effort that transactions are missed or delayed         | Provide a short and practical transaction-entry workflow           |
| Unreliable balances                | Recorded balances can differ from actual account balances                               | Provide transparent balance reconciliation                         |
| Unclear future cash flow           | Historical transactions do not automatically make upcoming cash flow easy to understand | Combine historical spending patterns with planned expenses         |
| Device synchronization uncertainty | Separate device records create uncertainty about the latest version                     | Provide reliable synchronization and clear sync status             |
| Financial privacy concerns         | Users may hesitate to store personal financial information in an application            | Minimize data collection and communicate privacy practices clearly |

These pain points are hypotheses and require validation through user interviews and task-based testing.

---

## 4. User Motivation

### Motivation Hypotheses

Users may be motivated to:

- Feel confident that personal financial records are accurate and current.
- Understand where their money comes from and where it goes.
- Anticipate the effect of upcoming expenses.
- Make financial plans earlier.
- Keep financial records private.
- Access financial information conveniently across multiple devices.

### Desired Outcomes

Monetra should help users achieve:

1. Greater confidence in their financial records.
2. Better understanding of historical cash flow.
3. More informed planning for upcoming expenses.
4. Consistent financial information across devices.
5. Greater control over personal financial information.

---

## 5. User Expectations

### Expectation Hypotheses

| Area                  | User Expectation                                                               |
| --------------------- | ------------------------------------------------------------------------------ |
| Transaction Recording | Common transactions can be entered and corrected quickly, especially on mobile |
| Balance Management    | Balances and reconciliation differences are clearly presented                  |
| Financial Reporting   | Actual transactions and projected cash flow are distinguishable                |
| Financial Projection  | Projection assumptions and historical periods are visible and adjustable       |
| Synchronization       | Changes synchronize reliably across devices                                    |
| Sync Feedback         | Delayed synchronization and synchronization issues are communicated clearly    |
| Backup and Recovery   | Backup and recovery procedures are understandable                              |
| Privacy               | Privacy practices are transparent and data collection is minimized             |

These expectations should guide MVP design and usability validation.

---

## 6. Jobs To Be Done (JTBD)

### Job 1: Record and Understand Personal Finances

**Situation**

When I manage my personal finances,

**Motivation**

I want to quickly record what comes in and goes out,

**Expected Outcome**

So I can trust my balances and understand my cash flow.

### Job 2: Plan Upcoming Expenses

**Situation**

When I plan expenses for the coming months,

**Motivation**

I want to combine those plans with patterns from my past spending,

**Expected Outcome**

So I can see likely cash-flow outcomes before committing.

### Job 3: Continue Across Devices

**Situation**

When I switch between my browser and another device,

**Motivation**

I want my private records and recent changes to stay in sync,

**Expected Outcome**

So I can continue recording without losing or duplicating data.

---

## 7. Empathy Map

### Primary Persona: Personal Finance Recorder

This empathy map is an initial hypothesis derived from the persona and identified pain points. It is not based on direct user interviews.

| Category | Hypothesis                                                                                 |
| -------- | ------------------------------------------------------------------------------------------ |
| Thinks   | "I want to know exactly how much money I have and where it goes."                          |
| Feels    | Concerned when recorded balances do not match actual balances                              |
| Says     | "I want to record my transactions without spending too much time."                         |
| Does     | Manually records income, expenses, and transfers; checks balances; plans upcoming expenses |

### Pains

- Repetitive transaction recording.
- Difficulty maintaining accurate balances.
- Uncertainty about future cash flow.
- Inconsistent records across devices.
- Concerns about financial data privacy.

### Gains

- Accurate and trustworthy financial records.
- Clear understanding of cash flow.
- Easier balance reconciliation.
- Better visibility into upcoming expenses.
- Convenient access across devices.
- Confidence in financial data privacy.

### Validation Status

Empathy map hypotheses require validation through interviews and observation of actual user behavior.

---

## 8. User Journey

### Core MVP Journey Hypothesis

| Stage              | User Action                                                                         | Need or Concern                                          | Monetra Response                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Set Up             | Create a private workspace, choose currency, and add accounts with opening balances | Understand privacy, recovery, and where data is stored   | Explain setup and recovery clearly; collect only necessary information                            |
| Record             | Enter income, expenses, and transfers as they happen                                | Keep entry quick and avoid mistakes                      | Provide a short form, useful defaults, clear validation, and confirmation                         |
| Review             | Check account balances and monthly cash flow                                        | Know whether records reflect actual balances             | Show actual records and balances; provide a transparent reconciliation flow                       |
| Plan               | Add upcoming expenses and inspect future monthly projections                        | Understand what is planned versus estimated from history | Show projection assumptions and periods; distinguish plans and estimates from actual transactions |
| Continue Elsewhere | Open Monetra on the second device or return after being offline                     | Avoid missing, duplicated, or overwritten changes        | Show sync status, safely retry changes, and surface conflicts with recovery guidance              |

### Journey Success Criteria

The user should be able to:

- Set up an account without unnecessary complexity.
- Record and correct financial transactions.
- Understand current account balances.
- Reconcile recorded balances against actual balances.
- Review upcoming expenses and projected cash flow.
- Continue working across devices without losing or duplicating changes.

### Validation Status

Initial journey hypothesis based on the agreed MVP scope.

Task-based usability testing is required before treating this journey as validated.

---

## 9. Customer Journey

### Scope

The customer journey describes the broader relationship between a potential user and Monetra, rather than only the sequence of tasks performed inside the application.

The following is an initial journey framework requiring further research.

| Stage         | User Activity                                          | User Concern                                        | Research Focus                                            |
| ------------- | ------------------------------------------------------ | --------------------------------------------------- | --------------------------------------------------------- |
| Awareness     | Discovers Monetra as a personal finance application    | Does Monetra solve my financial tracking needs?     | Understand how users discover financial applications      |
| Consideration | Evaluates Monetra against existing alternatives        | Can I trust the application with my financial data? | Identify decision factors and trust expectations          |
| Adoption      | Starts using Monetra and configures financial accounts | Is setup practical and understandable?              | Evaluate onboarding experience                            |
| Regular Usage | Records transactions and reviews financial information | Can I maintain accurate records consistently?       | Evaluate recurring usage and transaction-entry experience |
| Retention     | Continues using Monetra across devices and over time   | Can I rely on my records and synchronization?       | Evaluate long-term trust, reliability, and engagement     |

### Validation Status

Initial customer journey framework.

Awareness channels, adoption behavior, and retention patterns require additional user research.

---

## 10. User Feedback Strategy

### MVP Research Approach

- Test the core journey with a small number of people who track personal finances before broadening product scope.
- Ask participants to add and correct a transaction, reconcile an account balance, review a projection, and continue on a second device.
- Observe task completion, hesitation, errors, and points where users need help.
- Ask participants what they expected at each step.
- Collect feedback through short interviews or an in-app feedback channel.
- Make feedback optional and explain what information is submitted.
- Review feedback periodically and group recurring problems.
- Update the product backlog based on recurring issues rather than treating a single request as validated demand.

### Suggested Product Metrics

| Metric                     | Purpose                                                          |
| -------------------------- | ---------------------------------------------------------------- |
| Successful Task Completion | Measure whether users can complete essential workflows           |
| Transaction Entry Time     | Evaluate the efficiency of common transaction recording          |
| Reconciliation Completion  | Understand whether users can reconcile account balances          |
| Projection Comprehension   | Evaluate whether users understand projected cash flow            |
| Synchronization Failures   | Identify synchronization reliability problems                    |
| Recovery Failures          | Identify problems when recovering or restoring financial records |

### Privacy Considerations

Feedback collection must respect the sensitive nature of personal financial information.

- Never include transaction descriptions, amounts, account names, or balances in diagnostic logs by default.
- Collect only information necessary for product improvement.
- Make feedback submission optional.
- Explain what information is collected and how it is used.

---

## 11. Research Validation

The following activities are required to validate the initial hypotheses.

### User Research

- [ ] Conduct target-user interviews.
- [ ] Validate the primary user persona.
- [ ] Validate user pain points.
- [ ] Validate user motivations.
- [ ] Validate user expectations.
- [ ] Validate the empathy map.

### Usability Research

- [ ] Conduct transaction-entry usability testing.
- [ ] Test account balance reconciliation.
- [ ] Evaluate cash-flow projection comprehension.
- [ ] Test multi-device synchronization workflows.
- [ ] Evaluate backup and recovery expectations.

### Customer Research

- [ ] Validate customer awareness and discovery.
- [ ] Understand application adoption factors.
- [ ] Evaluate long-term usage and retention expectations.

---

## 12. Research Checklist

### User Understanding

- [x] User Persona (primary persona hypothesis documented)
- [x] User Pain Points (hypotheses documented)
- [x] User Motivation (hypotheses documented)
- [x] User Expectations (hypotheses documented)
- [x] Empathy Map (initial hypothesis documented)

### User Needs and Experience

- [x] Jobs To Be Done (hypotheses documented)
- [x] User Journey (core MVP journey hypothesis documented)
- [x] Customer Journey (initial framework documented)

### User Feedback

- [x] User Feedback Strategy (MVP research and privacy-conscious feedback approach documented)

### Further Validation

- [ ] Target-user interviews.
- [ ] Persona validation.
- [ ] Pain point validation.
- [ ] Motivation and expectation validation.
- [ ] Empathy map validation.
- [ ] Task-based usability testing.
- [ ] Customer journey validation.

---

## 13. Research Summary

Monetra's initial target user is a personal finance recorder who wants an accurate, manually maintained view of their financial situation.

The primary user needs identified are:

1. Practical manual transaction recording.
2. Reliable account balances and transparent reconciliation.
3. Clear historical cash-flow information.
4. Forward-looking expense planning.
5. Reliable synchronization across devices.
6. Privacy-conscious financial data management.

The initial user journey focuses on account setup, transaction recording, financial review, expense planning, and continuing across devices.

These hypotheses establish an initial foundation for MVP design and development.

However, they should not be treated as validated market findings until additional users have participated in interviews and usability testing.

**Research Status:** Initial user research hypotheses documented; user validation pending.
