# Diamontina Smile — Design System

Premium dental & smile aesthetics clinic. Everything below is defined once in
[`src/app/globals.css`](../src/app/globals.css) and consumed as Tailwind v4 tokens
or as the primitives in `src/components/ui`.

Guiding rules: mobile-first, premium and minimal, warm and low-contrast, no
generic SaaS styling, motion used sparingly (hover and focus only).

## 1. Colour

| Family   | Tokens                | Use |
| -------- | --------------------- | --- |
| Blush    | `blush-50…600`        | Signature pale pink. Section bands, soft buttons, selection. |
| Ivory    | `ivory-50…300`        | Warm off-white. Default page ground. |
| Cream    | `cream-100…400`       | Warmer alternating band, secondary surfaces. |
| Gold     | `gold-200…600`        | Accent only — hairlines, eyebrows, icons, one lead action. Never large fills. |
| Charcoal | `charcoal-50…900`     | All typography, plus dark surfaces. |

Semantic aliases to prefer in components: `background`, `surface`,
`surface-soft`, `surface-warm`, `surface-dark`, `foreground`, `foreground-soft`,
`muted`, `muted-soft`, `on-dark`, `on-dark-muted`, `accent`, `accent-soft`,
`line`, `line-soft`, `line-dark`.

## 2. Typography

- Display / headings — **Fraunces** (`font-display`), weight 400, tight tracking.
- Body / interface — **Jost** (`font-sans`), weight 300 by default.

Fluid scale, all `clamp()`-based: `text-display`, `text-hero`, `text-h1`,
`text-h2`, `text-h3`, `text-h4`, `text-xl`, `text-lg`, `text-base`, `text-sm`,
`text-xs`, `text-2xs`. Bare `h1`–`h4` already carry their size, family and
colour. `text-hero` is the page-hero headline step: it tops out lower than
`text-h1` so a two-line French headline keeps its break at every width.

Helper classes: `.eyebrow` (uppercase gold label), `.lead` (large muted intro).

## 3. Spacing

Base unit is 4px (`p-1` … `p-24`). Named fluid steps for page rhythm:

| Token         | Range           | Use |
| ------------- | --------------- | --- |
| `gutter`      | 20 → 40px       | Page inset, applied by containers. |
| `block`       | 32 → 56px       | Gap between blocks inside a section. |
| `section`     | 64 → 120px      | Standard section padding (`section-y`). |
| `section-lg`  | 88 → 160px      | Hero / feature padding (`section-y-lg`). |

## 4. Border radius

`rounded-xs` 4px · `rounded-sm` 8px · `rounded-md` 14px · `rounded-lg` 20px ·
`rounded-xl` 28px · `rounded-2xl` 40px · `rounded-pill`.
Plus `.frame-arch`, the signature tall arch used for photography.

## 5. Buttons

Class API: `.btn` + one of `.btn-primary`, `.btn-secondary`, `.btn-gold`,
`.btn-soft`, `.btn-ghost`, `.btn-on-dark`, plus a size `.btn-sm|md|lg`.
`.btn-link` is a text-only CTA with a gold rule and takes no size.

React API — `<Button variant="primary|secondary|gold|soft|ghost|onDark|link"
size="sm|md|lg" href?>`. Passing `href` renders a Next `<Link>`.

## 6. Layout

- `.container-site` (1248px), `.container-wide` (1408px), `.container-narrow` (736px) — each applies the fluid gutter.
- `.section-y` / `.section-y-lg` — vertical rhythm.
- `<Container width="site|wide|narrow">` and `<Section tone="ivory|surface|blush|cream|dark" size="default|lg">` wrap both.

## 7. Utilities & primitives

CSS utilities: `.eyebrow`, `.lead`, `.rule-gold`, `.panel`, `.frame-arch`,
`.divider`, `.wash-blush`.

React primitives in `src/components/ui`: `Button`, `Container`, `Section`,
`Panel`, `ArchFrame`, `Eyebrow`, `RuleGold`, `Divider`, `SectionHeading`.

Site composition lives in `src/components/site`: `Navbar`, `Hero`, `Wordmark`,
and the shared `nav-links` list.

`cn()` in `src/lib/utils.ts` merges class names. It extends tailwind-merge with
our custom `text-*` sizes — without that, a class list like
`text-h4 text-charcoal-800` loses the size, because tailwind-merge reads an
unknown `text-*` as a colour. Add any new `--text-*` token to that list.

## 8. Shadows & motion

`shadow-subtle`, `shadow-soft`, `shadow-lifted` — all warm-tinted and shallow.
Transitions default to 220ms with `--ease-out-soft`; `prefers-reduced-motion` is
honoured globally.
