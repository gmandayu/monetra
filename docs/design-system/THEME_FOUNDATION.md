# Monetra Theme Foundation

## 1. Purpose and Scope

This document defines the theme foundation and color token standards for Monetra.

Its purpose is to establish a consistent, semantic, and maintainable color system across web and mobile applications.

This document covers:

- Core color palette.
- Semantic color tokens.
- Functional financial colors.
- Surface and elevation tokens.
- Color usage conventions.
- Theme implementation principles.
- Accessibility requirements.
- Cross-platform consistency.

Component-specific styling and behavior are documented separately in `COMPONENT_FOUNDATION.md`.

General visual design standards are documented in `DESIGN_GUIDELINES.md`.

## 2. Theme Principles

The Monetra theme system follows these principles:

- Use centralized design tokens.
- Prefer semantic naming over raw color values.
- Maintain consistent visual meaning across platforms.
- Avoid unnecessary color variations.
- Preserve readability and accessibility.
- Separate brand colors from functional financial colors.
- Allow future theme variations without changing component implementations.

## 3. Color System

### 3.1 Primary Colors

| Token     | Value     | Purpose                                             |
| --------- | --------- | --------------------------------------------------- |
| Primary   | `#18181B` | Primary actions and prominent interface elements    |
| Secondary | `#52525B` | Secondary actions and supporting interface elements |

### 3.2 Status Colors

| Token   | Value     | Purpose                                          |
| ------- | --------- | ------------------------------------------------ |
| Success | `#047857` | Successful operations and positive feedback      |
| Warning | `#92400E` | Caution and conditions requiring attention       |
| Danger  | `#B91C1C` | Errors, destructive actions, and critical states |
| Info    | `#075985` | Informational messages and supporting feedback   |

Status colors should communicate meaning consistently throughout the application.

## 4. Semantic Colors

Semantic tokens define the intended role of colors within the interface.

| Token      | Value / Reference | Purpose                             |
| ---------- | ----------------- | ----------------------------------- |
| Background | `#FAFAFA`         | Main application background         |
| Foreground | `#18181B`         | Primary text and foreground content |
| Surface    | `#FFFFFF`         | Shared surface base                 |
| Card       | Surface           | Card backgrounds                    |
| Popover    | Surface           | Popover backgrounds                 |
| Border     | `#E4E4E7`         | Component and content boundaries    |
| Divider    | Border            | Content separation                  |
| Input      | `#E4E4E7`         | Input borders                       |
| Ring       | `#52525B`         | Focus indicators                    |
| Shadow     | Elevation tokens  | Surface and overlay elevation       |

### 4.1 Surface Rules

Surface is the shared base token for Card and Popover.

Card and Popover should reference Surface rather than introducing duplicate color definitions.

Separate surface tokens may be introduced when an actual visual requirement justifies the distinction.

### 4.2 Border and Divider Rules

Divider references Border.

Input uses the same base color as Border unless a specific interaction state requires a different semantic token.

### 4.3 Shadow Tokens

Shadow tokens represent elevation rather than literal colors.

They should support appropriate layering for:

- Cards.
- Popovers.
- Dialogs.
- Floating interface elements.

Shadow definitions should remain centralized and consistent across components.

## 5. Functional Financial Colors

Functional colors communicate the meaning of financial information.

| Token      | Value     | Purpose                                              |
| ---------- | --------- | ---------------------------------------------------- |
| Income     | `#047857` | Income transactions and positive financial movement  |
| Expense    | `#BE123C` | Expense transactions and outgoing financial movement |
| Transfer   | `#52637A` | Transfers between financial accounts                 |
| Budget     | `#6D28D9` | Budget-related information                           |
| Investment | `#7E22CE` | Investment-related information                       |
| Saving     | `#0F766E` | Savings-related information                          |

### 5.1 Financial Color Rules

- Income and expense must remain visually distinguishable.
- Transfers must not be confused with income or expenses.
- Budget, investment, and saving must maintain distinct meanings.
- Financial colors should be applied consistently across relevant features.
- Financial meaning must also be communicated through labels, signs, or other visual indicators.
- Colors must not be the sole indicator of transaction type or financial meaning.

## 6. Token Naming Conventions

Theme tokens should follow consistent semantic naming conventions.

Recommended categories:

- `color-primary`
- `color-secondary`
- `color-success`
- `color-warning`
- `color-danger`
- `color-info`
- `color-background`
- `color-foreground`
- `color-surface`
- `color-card`
- `color-popover`
- `color-border`
- `color-divider`
- `color-input`
- `color-ring`
- `color-income`
- `color-expense`
- `color-transfer`
- `color-budget`
- `color-investment`
- `color-saving`

Shadow tokens should use a consistent elevation-based naming convention.

Platform implementations may use naming conventions appropriate to their respective technologies while preserving shared semantic meanings.

## 7. Theme Implementation Principles

### 7.1 Centralized Definitions

Color values must be defined centrally rather than duplicated across components.

Components should consume semantic theme tokens instead of referencing arbitrary hexadecimal values.

### 7.2 Web and Mobile Consistency

Web and mobile applications must share:

- Core color values.
- Semantic color meanings.
- Financial color meanings.
- General theme hierarchy.

Platform-specific implementation details are acceptable when necessary.

### 7.3 Theme Extensibility

The token architecture should allow future theme variations, including dark mode, without requiring changes to individual component implementations.

Theme-specific values should be managed through centralized token definitions.

### 7.4 Avoid Unnecessary Duplication

- Reuse existing semantic tokens.
- Avoid creating duplicate tokens with identical purposes.
- Introduce new tokens only when justified by an actual design requirement.
- Keep documentation and implementation aligned.

## 8. Accessibility Requirements

Color usage must support accessible interface experiences.

Requirements:

- Maintain sufficient contrast between text and backgrounds.
- Validate text and interactive element contrast.
- Provide visible focus indicators.
- Avoid communicating meaning exclusively through color.
- Preserve readability across supported screen sizes.
- Validate semantic colors in their actual interface contexts.

Color combinations must be evaluated using their foreground and background pairings rather than assessing individual colors independently.

## 9. Theme Maintenance

When modifying theme tokens:

- Review the impact on existing components.
- Maintain semantic consistency.
- Validate accessibility implications.
- Check web and mobile implementations.
- Update relevant documentation.
- Avoid introducing unapproved arbitrary values.

Changes to established theme values should be deliberate and reflected in the centralized token definitions.

## 10. Design System Integration

This document works alongside:

- `DESIGN_PRINCIPLES.md`
- `DESIGN_GUIDELINES.md`
- `COMPONENT_FOUNDATION.md`

The Theme Foundation defines the shared color and theme token system.

Design Guidelines define broader visual standards.

Component Foundation defines how reusable UI components consume and implement those standards.

---

**Document Status:** Initial Theme Foundation

**Last Updated:** December 2026
