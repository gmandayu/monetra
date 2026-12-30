# Monetra — Color Guideline

## 1. Purpose

This document defines the color roles used by Monetra. It is a semantic guideline: application components should reference named design tokens rather than scattering raw color values throughout the codebase.

## 2. Existing brand colors

The current favicon artwork establishes these colors:

| Color        | Hex       | Current use        |
| ------------ | --------- | ------------------ |
| Dark neutral | `#18181B` | Favicon background |
| White        | `#FFFFFF` | Favicon symbol     |

The supplied logo presentation also includes black and white artwork. These are confirmed existing asset colors, not yet a complete application palette.

## 3. Palette structure

The full palette should be organized into semantic groups:

| Group       | Purpose                                                 |
| ----------- | ------------------------------------------------------- |
| Brand       | Recognizable Monetra identity and primary brand actions |
| Neutral     | Text, surfaces, borders, and backgrounds                |
| Success     | Positive confirmation and successful operations         |
| Warning     | Caution and attention-required states                   |
| Danger      | Errors and destructive actions                          |
| Information | Neutral informational messages                          |
| Financial   | Income, expense, and balance visualization              |

Do not finalize additional hex values until the primary brand palette has been reviewed and approved.

## 4. Semantic token approach

Use semantic token names in application code. Example names:

```text
color.brand.primary
color.brand.on-primary
color.surface.default
color.surface.elevated
color.text.primary
color.text.secondary
color.border.default
color.status.success
color.status.warning
color.status.danger
color.status.info
color.finance.income
color.finance.expense
```

The token names are illustrative. Keep naming consistent with the shared design-token implementation.

## 5. Financial data colors

Color may reinforce financial meaning, but must not be the only signal.

- Income should have a consistent visual treatment.
- Expenses should have a distinct, consistent treatment.
- Balances should remain neutral unless a status or comparison is being communicated.
- Negative or overdue states should use an appropriate semantic status treatment.

Always include clear labels, signs, or supporting text so the meaning remains understandable for users with color-vision differences and in monochrome contexts.

## 6. Contrast and accessibility

- Maintain readable contrast between text and its background.
- Check controls, icons, borders, and focus indicators—not just body text.
- Do not communicate success, error, income, or expense using color alone.
- Test light and dark themes independently if both are supported.

Use WCAG contrast guidance as the accessibility reference when selecting final values.

## 7. Light and dark themes

Define semantic tokens separately for light and dark themes. Do not simply invert every color. Preserve hierarchy, legibility, and the intended meaning of status and financial colors in both themes.

## 8. Usage rules

- Prefer semantic tokens over hard-coded values.
- Avoid introducing one-off colors for individual screens.
- Use accent colors purposefully rather than decorating every component.
- Keep chart colors distinguishable and consistent across reports.

## 9. Approval status

`#18181B` and `#FFFFFF` are confirmed by the current favicon. The complete brand, neutral, semantic, and financial palettes remain to be selected, tested, and approved before implementation.
