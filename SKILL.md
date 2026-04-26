---
name: zeus-tracker-design
description: Use this skill to generate well-branded interfaces and assets for Zeus Tracker (a movies & TV shows tracker), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

- `README.md` — brand overview, content fundamentals, visual foundations
- `colors_and_type.css` — CSS custom properties for all color & type tokens (mirrors Tamagui token names)
- `assets/` — logo, app icon, Zeus bolt SVG, iconography docs
- `ui_kits/mobile/` — interactive iPhone prototype with Home, Search, Detail, Watchlist, Stats, Profile screens and reusable components
- `preview/` — design-system specimen cards (colors, type, spacing, components)

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Reuse components from `ui_kits/mobile/Components.jsx` and `Screens.jsx` where possible.

If working on production code, the tokens in `colors_and_type.css` are named to match Tamagui's `$accent`, `$background`, `$color.fg`, `$radius.3` conventions — use them directly in `tamagui.config.ts`.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (platform, screen, dark/light, variations), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key brand rules:
- Dark-first cinematic vibe. Posters are heroes; chrome gets out of the way.
- Lightning yellow (`#FFD23F`) = primary accent, used sparingly.
- Cinema red (`#E5484D`) = destructive / "watching now".
- Type: Fraunces display (titles), Inter (UI), JetBrains Mono (episode codes/timecodes).
- Icons: Lucide at 1.75 stroke. The Zeus bolt ⚡ is the only custom glyph.
- Voice: Spanish primary, casual second-person. No emoji except ⚡.
