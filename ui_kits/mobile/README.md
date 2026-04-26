# Zeus Tracker — Mobile UI Kit

Interactive mobile UI kit for the Zeus Tracker product. Pixel-level recreation of the intended React Native experience, built in React with styles that mirror the Tamagui tokens in `colors_and_type.css`.

## Running

Open `index.html` in a browser. The device frame is an iPhone silhouette; tap the tab bar to switch between Home, Search, Watchlist, Stats, and Profile. Tap any poster to drill into the Detail screen.

## Files

| File | Purpose |
|---|---|
| `index.html` | Interactive entry point. Wires all screens into the iOS frame. |
| `ios-frame.jsx` | Starter iOS device frame (status bar, home indicator). |
| `Components.jsx` | Shared primitives — `TopNav`, `TabBar`, `ZButton`, `Badge`, `MetaRow`, `StarRating`, `Poster`, `Bolt`, `Icon`. |
| `Screens.jsx` | `HomeScreen`, `SearchScreen`, `DetailScreen`, `WatchlistScreen`, `StatsScreen`, `ProfileScreen`. |

## Notes

- Icons: Lucide via CDN. The custom **Zeus bolt** is an inline SVG component (`<Bolt />`).
- Poster art: there are no real posters in this prototype. Every poster is a procedurally-generated cinematic gradient with the title laid over it in Fraunces — a placeholder pattern so the layout reads without stock imagery. Swap for real posters when wiring to TMDB/IMDB.
- Tokens: All color and font values come from `Z` (mirrors `colors_and_type.css` custom properties). In production, swap `Z.accent` for `$accent`, etc.
