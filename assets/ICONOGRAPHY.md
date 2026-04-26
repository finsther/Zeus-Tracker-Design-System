# Iconography — Zeus Tracker

## System

**Primary icon set:** [Lucide Icons](https://lucide.dev) (ISC license) — the same set used by many modern React/React Native apps. Chosen because it has first-class React Native support (`lucide-react-native`), is tree-shakeable, and matches our sober-but-modern visual tone.

- **Stroke width:** 1.75px (between Lucide's default 2 and the thinner 1.5 variant — gives a slightly refined feel).
- **Grid:** 24×24. Use 20×20 in dense tab bars, 32×32 in empty states.
- **Style:** Outline only. **No filled icons**, except toggle-on states (e.g., bookmark → filled when added to watchlist).
- **Color:** Inherits `currentColor`. Use `--color-fg-muted` for passive icons, `--color-fg` for active, `--color-accent` for brand/selected states.
- **Corner joins:** Rounded (Lucide default).

### Usage in code

```tsx
// React Native (in-product)
import { Heart, Bookmark, Search, Star } from 'lucide-react-native';
<Heart size={24} strokeWidth={1.75} color={color.fgMuted} />

// Web HTML previews (this design system)
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="heart" stroke-width="1.75"></i>
<script>lucide.createIcons();</script>
```

### Core icons used in the product

| Concept | Lucide name |
|---|---|
| Home / feed | `home` |
| Search | `search` |
| Watchlist (save) | `bookmark` / `bookmark-check` (filled active) |
| Watched (mark) | `check` / `check-circle-2` |
| Currently watching | `play-circle` |
| Rating | `star` |
| Favorite | `heart` / `heart-fill` (via filled prop) |
| Profile | `user-round` |
| Stats | `bar-chart-3` |
| Filter | `sliders-horizontal` |
| Sort | `arrow-up-down` |
| Back / nav | `chevron-left` |
| Share | `share` |
| Settings | `settings` |
| Notifications | `bell` |
| Episode | `tv` / `film` |
| Runtime / duration | `clock` |
| Release date | `calendar` |
| Cast | `users` |

## The Zeus Bolt

The **lightning bolt** ⚡ is the one custom brand glyph. It lives in `assets/zeus-bolt.svg` and has three uses only:

1. **App mark / logo** — paired with the "Zeus Tracker" wordmark, or standalone in avatars and app icons.
2. **"Featured" / editorial badge** — on promoted titles ("⚡ Picks of the week").
3. **High-rating accent** — next to ratings ≥ 9.0 ("⚡ 9.4"), substituting the star.

It is **not** a decorative icon. Don't scatter it in menus or empty states. Use `assets/zeus-bolt.svg` for crisp rendering at any size.

## Emoji policy

- Generally avoided in product UI.
- The one exception: ⚡ appears sparingly as described above; when rendering on a system that supports it we prefer the SVG so styling is consistent.
- Emoji may appear in **user-generated content** (reviews, notes) — that's their voice, not ours.

## Unicode characters

Used as typographic glyphs, not as icons:
- `·` (middle dot) — separator in meta rows (`2024 · 2h 16m · Drama`).
- `—` (em dash) for author attributions.
- `★` — avoided; always use the Lucide `star` icon instead, so weight/color behave consistently across themes.
