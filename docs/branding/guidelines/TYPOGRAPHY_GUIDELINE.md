# Monetra — Typography Guideline

## 1. Purpose

Typography should make financial information easy to scan, compare, and understand across web and mobile.

## 2. Typeface direction

Use a highly legible sans-serif typeface for application interfaces. The final font family has not yet been approved; select one that is available and renders consistently across the supported platforms.

The logo wordmark is a separate brand asset. Do not assume that the interface typeface must match the wordmark lettering.

## 3. Typographic roles

| Role    | Intended use                               |
| ------- | ------------------------------------------ |
| Display | Large introductory or dashboard statements |
| Heading | Page and section titles                    |
| Body    | Explanations and general content           |
| Label   | Form labels, tabs, and control names       |
| Caption | Supporting details and metadata            |
| Numeric | Amounts, balances, and financial summaries |

## 4. Hierarchy

Establish a clear hierarchy through size, weight, and spacing. Avoid using many near-identical text styles.

Recommended principles:

- Use stronger weights for headings and key totals.
- Keep body text comfortable to read.
- Use secondary text styles for supporting information, not essential financial values.
- Avoid long passages in all caps.
- Keep line lengths manageable, especially on desktop.

Exact font sizes, weights, line heights, and letter spacing should be defined as design tokens after the typeface is selected.

## 5. Financial numbers

Financial values are a primary content type in Monetra.

- Align comparable amounts consistently in tables and lists.
- Use tabular numerals where supported so digits align vertically.
- Keep currency symbols and amount formatting consistent.
- Distinguish primary totals from supporting amounts through hierarchy, not decoration.
- Avoid truncating important balances where possible.

## 6. Localization and formatting

Typography must support the characters and number formats required by the application's supported locales. Currency formatting, decimal separators, grouping separators, and date formats should follow locale-aware application logic rather than being embedded in static text styles.

## 7. Cross-platform consistency

Web and mobile should share the same typographic roles and hierarchy. Platform-specific font rendering may differ; verify line wrapping, clipping, and baseline alignment on actual target devices.

## 8. Accessibility

- Do not rely on very small text for important financial information.
- Maintain sufficient text contrast.
- Allow text to scale where the platform supports it.
- Avoid conveying hierarchy through color alone.

## 9. Approval status

The direction is a clean, legible sans-serif system. The final typeface and numerical styles remain to be selected and approved.
