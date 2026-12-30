# Monetra — Icon Guideline

## 1. Purpose

This document defines the roles and visual consistency rules for Monetra's brand and interface icons.

## 2. Icon categories

Keep these icon types distinct:

| Category     | Role                                               | Example                        |
| ------------ | -------------------------------------------------- | ------------------------------ |
| Brand symbol | Represents Monetra as a brand                      | The Monetra `M` mark           |
| App icon     | Identifies the installed mobile application        | 1024 × 1024 master artwork     |
| Favicon      | Identifies the website in browser contexts         | `public/favicon.svg`           |
| UI icon      | Communicates an action, navigation item, or status | Search, edit, settings, delete |

The brand symbol should not be replaced by a generic interface icon.

## 3. Existing favicon

The current favicon uses a 48 × 48 viewBox, a dark `#18181b` rounded-square background, and a white `#ffffff` Monetra `M` symbol. Preserve this artwork unless a deliberate brand update is approved.

## 4. Visual style

Interface icons should be:

- Simple and recognizable at their intended size.
- Consistent in visual weight and optical alignment.
- Clear at common web and mobile display sizes.
- Used consistently for the same action throughout the product.
- Paired with a text label when the meaning may be ambiguous.

Prefer one coherent icon family for the application rather than mixing unrelated styles.

## 5. Size and alignment

Use a small, consistent set of icon sizes defined by the product's design tokens. Align icons optically with adjacent text and controls; mathematical centering alone may not look visually centered.

Do not enlarge a small icon by stretching a low-resolution raster image. Use vector artwork where possible.

## 6. Color

Use the interface color tokens for UI icons:

- Primary actions: the relevant action or brand token.
- Secondary actions: secondary foreground token.
- Disabled controls: disabled foreground token.
- Destructive actions: destructive semantic token.

Do not use color as the only way to communicate status or meaning.

## 7. Accessibility

- Provide accessible labels for icon-only buttons.
- Decorative icons should not create redundant screen-reader announcements.
- Ensure sufficient contrast against the icon's background.
- Do not rely on an icon alone when its meaning is not widely understood.

## 8. App icon and favicon

App icon and favicon artwork should use the Monetra symbol without the full wordmark or tagline when the available space is too small. Test the artwork at actual launcher, browser-tab, and pinned-shortcut sizes.

## 9. Avoid

Do not mix filled and outlined icon families without a defined reason, use emoji as substitutes for product icons, distort icon proportions, or introduce decorative details that reduce legibility.
