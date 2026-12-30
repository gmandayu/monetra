# Monetra UI Guideline

## Overview

This document defines the user interface and experience principles for Monetra.

The goal is to create a clear, consistent, accessible, and practical financial tracking experience across web and mobile applications.

## Design Principles

### 1. Clarity

Financial information should be easy to understand.

- Use clear labels.
- Present important values prominently.
- Avoid unnecessary visual complexity.
- Distinguish actual records from projections.

### 2. Consistency

Maintain consistent interaction patterns and visual language across the product.

### 3. Practicality

Routine financial recording should require minimal unnecessary interaction.

### 4. Accuracy

Display financial values and transaction information clearly to reduce user errors.

### 5. Accessibility

Interfaces should remain usable across different devices and accessibility needs.

## Visual Design

The design system should define:

- Color palette.
- Typography.
- Spacing.
- Layout.
- Borders and radii.
- Elevation and shadows.
- Iconography.
- Component states.

Exact design tokens should be maintained in a centralized design system rather than duplicated across screens.

## Typography

Typography should prioritize:

- Readability.
- Clear hierarchy.
- Consistent font usage.
- Legible financial values.
- Appropriate text sizing.

Financial amounts should remain easy to scan.

## Color Usage

Color should communicate meaning consistently.

Potential semantic roles:

- Primary — Main actions and brand emphasis.
- Success — Positive confirmations and income indicators.
- Danger — Destructive actions and expense-related warnings where appropriate.
- Warning — Important notices.
- Neutral — Supporting information and general interface elements.

Color must not be the only way to communicate financial meaning.

## Layout and Spacing

- Maintain consistent spacing.
- Group related information.
- Prioritize important financial information.
- Avoid overcrowded screens.
- Support different screen sizes.
- Keep common actions easy to reach.

## Components

Common components may include:

- Buttons.
- Inputs.
- Selectors.
- Dialogs.
- Bottom sheets.
- Cards.
- Lists.
- Transaction items.
- Account summaries.
- Financial amount displays.
- Empty states.
- Loading indicators.
- Error messages.

Reusable components should have consistent behavior and documented variants.

## Transaction Entry

Transaction forms should prioritize speed and accuracy.

Requirements:

- Clearly identify transaction type.
- Validate required inputs.
- Display monetary values clearly.
- Prevent accidental duplicate submission.
- Provide understandable validation feedback.
- Communicate successful saves and failures.

## Financial Information

- Distinguish income, expenses, and transfers.
- Display currency consistently.
- Avoid ambiguous date and period labels.
- Separate actual values from planned and projected values.
- Avoid relying on color alone to communicate financial meaning.

## Responsive Design

### Web

- Support desktop and smaller browser layouts.
- Use available screen space effectively.
- Maintain readable tables, lists, and summaries.

### Mobile

- Prioritize touch interaction.
- Maintain comfortable touch targets.
- Avoid unnecessary horizontal scrolling.
- Respect platform interaction conventions.

## Interface States

Important screens should account for:

- Loading.
- Empty.
- Success.
- Error.
- Offline.
- Pending synchronization.
- Disabled interactions.

## Accessibility

- Use semantic elements where supported.
- Provide accessible labels.
- Support keyboard interaction on web.
- Maintain sufficient contrast.
- Preserve readable text sizing.
- Provide visible focus indicators.
- Support assistive technologies.

## Platform Consistency

Web and mobile should share the same product principles and domain behavior.

Visual implementation may differ when platform conventions require it.

## Design System Maintenance

Design tokens and reusable components should be updated centrally.

UI changes should be reviewed for consistency, responsiveness, and accessibility.
