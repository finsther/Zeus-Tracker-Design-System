# Zeus Tracker — Design System

**Zeus Tracker** is a movies & TV shows tracker. Users log what they've watched, save what they want to see, rate titles, and build a personal viewing history. The name nods to Zeus — god of the sky, ruler of Olympus — hinting that watching is an act of divine judgment: *thumbs up from Olympus*.

This design system provides the visual foundations, tokens, and UI kit to build the Zeus Tracker product consistently across **Web** and **React Native**, using [Tamagui](https://tamagui.dev) as the cross-platform runtime.

---

## Sources

- **Design system framework:** [tamagui/tamagui](https://github.com/tamagui/tamagui) — used for token architecture, theme structure, and component primitives (`YStack`, `XStack`, `Button`, `Input`, etc.).
- **Backend repo:** `finsther/zeus-tracker` (private) — Node.js + Postgres API. No frontend exists yet; this design system defines the product's visual direction from scratch.
- **Related backend:** `finsther/watchTracker` — early prototype, minimal.
- **Brand direction:** Decided by the design system (see [Visual Foundations](#visual-foundations)). Product is pre-launch; no existing brand guidelines.

> ⚠️ Because the product is pre-launch and no frontend exists, the visual foundations in this document are **proposed**, not documented from production. Everything here is a starting point to iterate on.

---

## The Product

Zeus Tracker helps people keep a personal journal of the movies and TV shows they watch, organized in three simple flows:

1. **Want to see** — a watchlist of titles queued for later.
2. **Watching** — currently airing shows, episode progress tracked.
3. **Watched** — a diary of everything finished, with a rating and optional note.

Secondary surfaces include search & discovery, a detail page per title, stats ("year in review"), and social touches (seeing what friends watched). The product is mobile-first but needs a web counterpart.

---

## Index

| File / Folder | Purpose |
|---|---|
| `README.md` | This file — brand overview, content & visual foundations, iconography. |
| `colors_and_type.css` | CSS custom properties for all color and type tokens (light + dark). |
| `SKILL.md` | Agent skill entry point — use when generating Zeus Tracker artifacts. |
| `fonts/` | Webfont files (Fraunces display + Inter body + JetBrains Mono). |
| `assets/` | Logos, icons (Lucide set), sample poster images, brand marks. |
| `preview/` | Design-system tab cards (colors, type, components, etc.). |
| `ui_kits/mobile/` | React Native–flavored UI kit with core screens. |
| `ui_kits/web/` | Web UI kit with core screens. |

Jump to a section:
- [Content Fundamentals](#content-fundamentals)
- [Visual Foundations](#visual-foundations)
- [Iconography](#iconography)
- [Tokens](#tokens)

---

## Content Fundamentals

### Voice: *quiet cinephile, occasional wink at Olympus*

Zeus Tracker talks like a friend who loves movies but doesn't lecture. It's warm, literate, and low-key. The Zeus metaphor is a seasoning, not the main dish — you'll see a lightning bolt here, a "from the gods" rating label there, but the copy itself is plain and modern.

- **Default voice:** Spanish (primary market), with English as secondary.
- **Person:** Second person, informal — *tú*, not *usted*. In English, "you".
- **Casing:** Sentence case for UI labels and buttons. Title case only for proper titles of movies/shows.
- **Emoji:** Sparingly. ⚡ is the one "brand emoji" allowed as a rating badge or empty-state accent. Avoid general-purpose emoji in product copy.
- **Punctuation:** Oxford comma on. Use en-dashes — like this — for asides.
- **Numbers:** Ratings are 1–10 (half stars allowed). Episode counts are "S02 · E04", not "Season 2, Episode 4".

### Examples

| Context | ✅ Do | ❌ Don't |
|---|---|---|
| Watchlist empty state (ES) | "Tu lista está vacía. Guarda algo para verlo después." | "¡Ups! 🎬 No hay nada aquí todavía 😊" |
| Rating prompt (ES) | "¿Qué te pareció?" | "¡Califícala ahora!" |
| Mark-as-watched CTA | "Marcar como vista" | "✓ VISTO" |
| Push notification | "Nuevo episodio de *Severance* disponible." | "¡Hey cinéfilo! ⚡ Zeus dice que hay algo nuevo" |
| Error | "No se pudo cargar. Intenta de nuevo." | "¡Algo salió mal! 😱" |
| Section header | "Vistas recientemente" | "RECIENTES" |
| Stats callout | "Viste 142 películas este año." | "¡Guau, 142 películas! 🔥🔥" |

### Do-nots

- Don't over-explain. Labels should be one line, max.
- Don't hype ("Amazing!", "Awesome!"). Let the content speak.
- Don't use mythology words as core nouns ("Olympus," "Zeus's pick"). Keep it in ornament, not skeleton.
- Don't use ALL CAPS for emphasis. Use weight or color.

---

## Visual Foundations

### Motif & vibe

**Cinematic, dark-first, sober with vibrant accents.** Zeus Tracker should feel closer to Letterboxd or the Criterion Channel than to a mass-market streaming app. The UI is a stage; the posters are the show. Chrome gets out of the way.

### Color system

- **Base:** A deep, slightly blue-black backdrop (`#0B0D12`) with warm-neutral grays on top. Dark is default; light theme exists and is equally polished.
- **Accent (primary):** **Lightning Yellow** `#FFD23F` — used for primary actions, the Zeus mark, and a single rating badge. Never as a background wash.
- **Accent (secondary):** **Cinema Red** `#E5484D` — used for destructive actions and "watching now" indicators. Sparse.
- **Semantic:** green (success / watched), amber (warning / episode pending), red (error / destructive), blue (info — used rarely).
- **Imagery tonal bias:** Poster art is shown at full saturation; surrounding chrome biases slightly warm (a touch of amber in the grays) so posters feel embedded, not pasted on.

### Typography

- **Display — *Fraunces***: an expressive, cinema-marquee serif used for titles, big numbers, and section headers. Italic is welcome here.
- **Body — *Inter***: neutral, legible, tight line-height. Used for everything UI.
- **Mono — *JetBrains Mono***: for timecodes, episode codes ("S02 · E04"), and technical labels only.

### Spacing & sizing

Tamagui's `$size.1`–`$size.20` scale. Base unit is 4px; common values are 4, 8, 12, 16, 20, 24, 32, 40, 56, 72. Vertical rhythm favors generous space around hero units (posters, titles) and tighter spacing inside lists.

### Corner radii

- `$radius.1` = 4px — inputs, chips.
- `$radius.2` = 8px — buttons, small cards.
- `$radius.3` = 12px — cards, poster tiles.
- `$radius.4` = 16px — sheets, large cards.
- `$radius.full` = 9999px — avatars, pill tags.

Poster art tiles use `$radius.3`. Buttons use `$radius.2`. Avoid fully-rounded "pill" buttons except for chips/filters.

### Elevation & shadow

Dark-first: shadows are subtle (`0 2px 8px rgba(0,0,0,0.35)` for cards, `0 12px 32px rgba(0,0,0,0.55)` for modals). On light surfaces, shadows are warmer and softer. **Never combine a visible border and a shadow** — pick one. Cards at rest use neither (they rely on background contrast); on hover they pick up the card shadow.

### Borders

Hairlines are `1px solid $borderColor` where `$borderColor` = a mid-neutral at 14% alpha on dark, 8% on light. Border is rarely visible — used for dividers, input outlines, and disabled surfaces only.

### Backgrounds & imagery

- **Dominant surface:** solid `$background` (no gradients on the main canvas).
- **Hero detail pages:** full-bleed poster backdrop with a dark **protection gradient** (top transparent, bottom 90% `$background`) so overlaid text stays legible.
- **Never** use ambient purple/blue mesh gradients. Never use stock abstract imagery.
- Posters are the hero. Everything else is supporting chrome.

### Transparency & blur

- **Navigation bars** (top & tab) use `backdrop-filter: blur(24px)` over `$background@80%` when content scrolls under them.
- **Modals** use a fully opaque scrim (`#000@60%`), no blur (cinema curtain feeling).
- Avoid decorative glass. Only use blur where there's real content to obscure.

### Motion

- **Fade + rise:** list items enter with a 150ms fade + 4px upward translate, staggered by 20ms. Easing = `cubic-bezier(0.2, 0.8, 0.2, 1)` (Tamagui's "quick").
- **Press:** buttons scale to 0.97 on press (not color change alone). 100ms.
- **Hover:** on web, background brightens 6% (dark) or darkens 4% (light). No color shifts.
- **Poster tap:** 200ms shared-element transition from tile → detail page (on RN).
- No bounces, no spring overshoot in UI chrome. Spring is allowed for the rating-stars "pop" when you select a score.

### Layout rules

- **Top nav** (48px on mobile, 64px on web) is fixed. Tab bar on mobile (72px) is fixed.
- **Safe area** respected on all screens.
- **Max content width** on web = 1200px centered. On ultra-wide, grow side gutters instead of content.
- **Posters:** 2:3 aspect ratio everywhere. Never crop. Grid gap = `$size.3` (12px).

### Cards

- **Poster card** (list item): no shadow, no border. Gap-separated. Rounded `$radius.3`.
- **Content card** (a stat, a review): `$background@elev1` surface (slightly lighter than canvas on dark, slightly darker on light). Rounded `$radius.3`. Padding `$size.4` (16px).
- **Featured hero**: full-bleed poster backdrop + protection gradient + title + CTAs layered on top. Rounded `$radius.4`.

### States

- **Hover (web):** background lift by 6% on dark, 4% darken on light. Cursor `pointer`.
- **Press:** 0.97 scale + background lift ×1.5.
- **Focus:** 2px ring in `$accent` at 60% alpha, 2px offset. Always visible on keyboard focus.
- **Disabled:** 40% opacity, no pointer events.
- **Loading:** shimmering skeleton blocks at `$backgroundStrong` — no spinners in the content area.

---

## Iconography

See [`assets/ICONOGRAPHY.md`](assets/ICONOGRAPHY.md) for full details.

**Short version:** Zeus Tracker uses **[Lucide Icons](https://lucide.dev)** (MIT) — clean 24×24 stroke icons, 1.75px stroke, rounded joints, no fill. Loaded from the Lucide CDN in HTML previews and via `lucide-react` / `lucide-react-native` in product.

The **Zeus Bolt** ⚡ is the only branded custom glyph — used for the app mark, the "Featured" badge, and as a rating accent (e.g. "⚡ 9.2"). Emoji is otherwise avoided.

---

## Tokens

See [`colors_and_type.css`](./colors_and_type.css) for the full CSS custom-property manifest. Tokens map 1:1 to Tamagui's token structure so the same names work in `tamagui.config.ts`:

```ts
// In product code
<Button size="$4" backgroundColor="$accent" color="$accentContrast">
  Marcar como vista
</Button>
```

Namespaces: `$color`, `$space`, `$size`, `$radius`, `$zIndex`, `$font`.
