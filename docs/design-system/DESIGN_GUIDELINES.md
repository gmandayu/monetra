# Monetra Design Guidelines

## 1. Purpose and Scope

This document defines the visual design standards used throughout Monetra.

Its purpose is to maintain a coherent visual identity and ensure that the interface remains clear, readable, accessible, and consistent across web and mobile platforms.

This document covers:

- Color system.
- Typography.
- Spacing and layout.
- Visual hierarchy.
- Borders, radii, and elevation.
- Iconography.
- Responsive visual behavior.
- Visual accessibility.
- Design token management.

Brand identity and asset-specific requirements are documented separately in `docs/branding/`.

Component architecture, variants, states, and implementation behavior are documented in `COMPONENT_FOUNDATION.md`.

## 2. Visual Design Direction

Monetra follows a minimal, clear, trustworthy, and approachable visual direction.

The visual language should:

- Prioritize financial information and task clarity.
- Avoid unnecessary decorative elements.
- Maintain consistent spacing and alignment.
- Use color purposefully.
- Establish a clear visual hierarchy.
- Support comfortable reading across different screen sizes.

Visual decisions should support usability rather than compete with the information users need to understand.

## 3. Design Tokens

### 3.1 Token Principles

Visual values should be managed through centralized design tokens rather than duplicated throughout the application.

Tokens should provide a consistent source of truth for:

- Colors.
- Typography.
- Spacing.
- Border radii.
- Borders.
- Elevation and shadows.
- Component-related visual properties.

### 3.2 Semantic Naming

Tokens should use names based on their intended meaning and usage rather than relying exclusively on raw color values.

Examples:

- `color-background`
- `color-foreground`
- `color-primary`
- `color-secondary`
- `color-muted`
- `color-border`
- `color-success`
- `color-warning`
- `color-danger`
- `color-information`

Actual token names must remain consistent with the implemented token architecture.

### 3.3 Token Maintenance

- Avoid unnecessary duplicate tokens.
- Reuse semantic tokens where appropriate.
- Keep platform implementations aligned.
- Update documentation when approved token values change.
- Do not introduce arbitrary visual values without a clear reason.

## 4. Color System

### 4.1 Color Principles

Color should communicate hierarchy, state, and meaning.

The palette should support a trustworthy and approachable personal finance experience.

Color usage must:

- Maintain sufficient contrast.
- Support readable text and interface elements.
- Use semantic colors consistently.
- Remain understandable in different interface states.
- Avoid using color as the sole indicator of meaning.

### 4.2 Color Categories

The color system should account for the following categories:

| Category    | Purpose                                                                   |
| ----------- | ------------------------------------------------------------------------- |
| Brand       | Establish Monetra's visual identity                                       |
| Neutral     | Provide backgrounds, surfaces, borders, and text                          |
| Success     | Communicate successful operations and positive states                     |
| Warning     | Indicate caution or conditions requiring attention                        |
| Danger      | Communicate errors and destructive or critical states                     |
| Information | Provide informational feedback                                            |
| Financial   | Support the interpretation of income, expenses, and financial information |

### 4.3 Financial Colors

Financial colors should reinforce the meaning of financial information.

Requirements:

- Income and expense must be visually distinguishable.
- Financial meaning must also be communicated through labels, signs, or other visual indicators.
- Transfers must not be confused with income or expenses.
- Financial colors must remain readable in supported themes.

### 4.4 Theme Support

The color system should support theme variations where implemented.

Light and dark themes must preserve:

- Text readability.
- Component contrast.
- Semantic meaning.
- Visual hierarchy.
- Consistent interaction states.

### 4.5 Color Approval

The current favicon establishes the following existing brand colors:

- Dark: `#18181B`
- White: `#FFFFFF`

These values provide a reference for the existing brand asset, not a complete approved application palette.

Additional palette values must be reviewed, tested, and approved before being treated as final design standards.

## 5. Typography

### 5.1 Typography Principles

Typography should prioritize readability, hierarchy, and efficient scanning of financial information.

The typography system should provide consistent roles for:

- Display text.
- Headings.
- Body text.
- Labels.
- Captions.
- Financial and numeric values.

### 5.2 Typography Hierarchy

Each text role should have a clearly defined purpose.

Requirements:

- Page headings should establish content hierarchy.
- Section headings should distinguish content groups.
- Body text should remain comfortable to read.
- Labels should clearly identify controls and values.
- Captions should provide secondary information without becoming difficult to read.
- Financial values should remain easy to scan.

### 5.3 Financial Typography

Financial values require particular attention to alignment and readability.

Where supported:

- Use tabular numerals for aligned financial values.
- Maintain consistent numeric formatting.
- Distinguish primary amounts from supporting information.
- Respect locale-aware currency and number formatting.

### 5.4 Font Selection

The font family must be selected based on:

- Readability.
- Cross-platform availability.
- Supported character sets.
- Rendering consistency.
- Performance considerations.

The final font family remains subject to explicit approval and implementation.

## 6. Spacing and Layout

### 6.1 Spacing Principles

Spacing should establish clear relationships between interface elements.

Requirements:

- Use a consistent spacing scale.
- Group related information visually.
- Maintain sufficient separation between unrelated content.
- Avoid unnecessarily dense layouts.
- Preserve comfortable interaction areas.

### 6.2 Layout Principles

Layouts should prioritize information according to importance and user tasks.

Requirements:

- Establish clear content hierarchy.
- Use consistent alignment.
- Keep related information together.
- Maintain readable content widths.
- Avoid unnecessary visual clutter.
- Ensure important actions are easy to locate.

### 6.3 Responsive Layout

Layouts must adapt to supported screen sizes.

Responsive changes may include:

- Column adjustments.
- Navigation presentation.
- Content width.
- Component arrangement.
- Spacing adjustments.
- Information density.

Essential information and functionality must remain accessible when layouts change.

## 7. Borders, Radii, and Elevation

### 7.1 Borders

Borders should define boundaries and relationships without creating unnecessary visual noise.

Use borders where they improve:

- Component separation.
- Input identification.
- Content grouping.
- Interface clarity.

### 7.2 Border Radii

Border radii should follow a consistent visual scale.

Avoid arbitrary radius values that create inconsistent component appearances.

### 7.3 Elevation and Shadows

Elevation and shadows should communicate meaningful visual layering.

Use them selectively for elements such as:

- Dialogs.
- Popovers.
- Menus.
- Floating interface elements.

Avoid excessive shadows or unnecessary decorative depth.

## 8. Iconography

### 8.1 Icon Principles

Icons should be recognizable, consistent, and appropriate for their intended purpose.

Requirements:

- Use a coherent icon family.
- Maintain consistent visual weight.
- Use appropriate sizing.
- Avoid unnecessary decorative icons.
- Do not rely on ambiguous symbols for important actions.

### 8.2 Icon Usage

Icons may support:

- Navigation.
- Actions.
- Financial categories.
- Status indicators.
- Information hierarchy.

Interactive icons must provide accessible names or labels.

Icons that communicate important information should include an appropriate textual alternative where necessary.

### 8.3 Brand and Interface Icons

Brand symbols, application icons, favicons, and interface icons serve different purposes.

Their usage must follow the corresponding branding guidelines in `docs/branding/`.

## 9. Visual Hierarchy

The interface should make important information easy to identify.

Visual hierarchy should be established through appropriate combinations of:

- Typography.
- Color.
- Spacing.
- Alignment.
- Component structure.
- Borders and elevation.

Financial values, transaction information, and primary actions should receive appropriate emphasis based on their context.

Avoid excessive emphasis that makes multiple elements compete for attention.

## 10. Visual States

Visual styling should clearly distinguish relevant interface states.

These may include:

- Default.
- Hover.
- Focus.
- Active.
- Selected.
- Disabled.
- Loading.
- Success.
- Warning.
- Error.

States should remain visually consistent across equivalent components.

## 11. Accessibility

Visual design must support accessible use.

Requirements:

- Maintain sufficient contrast between text and backgrounds.
- Provide visible focus indicators.
- Avoid color-only communication.
- Preserve readable typography.
- Ensure important information remains distinguishable.
- Consider different screen sizes and display conditions.

Color combinations and typography choices should be reviewed as part of accessibility validation.

## 12. Cross-Platform Visual Consistency

Web and mobile applications should share a coherent visual identity.

Shared visual foundations include:

- Brand colors.
- Typography roles.
- Icon language.
- Visual hierarchy.
- Semantic meaning.
- General spacing principles.

Platform-specific adjustments are acceptable when necessary to respect native conventions and improve usability.

## 13. Design Guideline Maintenance

This document should evolve alongside the implemented design system.

When visual standards change:

- Review existing token usage.
- Check consistency across platforms.
- Validate accessibility implications.
- Update related branding documentation where necessary.
- Keep implementation and documentation aligned.

Unapproved visual values or provisional choices must not be presented as finalized standards.

---

**Document Status:** Initial Design Guidelines

**Last Updated:** December 2026
