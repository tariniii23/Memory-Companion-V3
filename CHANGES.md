# Memory Companion: visual redesign

`memory-companion-app.zip` is a drop-in replacement for the zip in the repo. It holds the same files as before plus a `fonts/` folder. Everything the app did before still works the same way: three languages, read-aloud, caregiver PIN, editing, photos, text size, dark mode and offline use.

## What changed

- **Icons:** every emoji (🌿👥☀️🖼️💗🔒🔊📞👤🌸☐☑) is replaced by one hand-drawn SVG icon set with a single stroke weight. Icons are hidden from screen readers and from read-aloud.
- **Type:** Atkinson Hyperlegible Next, a typeface designed for readers with low vision, set in Noto Sans Devanagari for Hindi and Marathi. The font files are bundled and cached by the service worker, so they work offline. Licences are in `fonts/`.
- **Colour:** the same mauve, cream and sage palette, with tones adjusted so every text pair passes WCAG AA. Body text is about 13:1. Dark mode was retuned to match.
- **Layout:** the screens are no longer stacks of identical pink pills. There is now a clear hierarchy:
  - a brand header, and a softer read-aloud bar that turns solid while speaking;
  - home rows with colour-coded icons, with "I Need Help" as the one strong action;
  - Language and Caregiver in a quiet group at the bottom;
  - Back and Home in a bar that stays at the bottom of the screen on every inner screen.
- **People without a photo** show their initial on a soft tile instead of 👤. The initial comes from CSS, so read-aloud never says it.
- **My Day:** round checkmarks, a sage "Done" state with a label, and small sunrise, sun and moon section icons. Empty time-of-day sections are hidden.
- **Caregiver area:** each section shows how many items it holds. Settings sit in one panel. Remove turns solid red on "Tap again to remove". The edit form previews the current photo. PIN errors appear as an inline alert.
- **Home** shows today's date in the chosen language, to help with orientation.
- Visible keyboard focus everywhere, a gentle entrance on each screen, and no motion when the device asks for reduced motion.
- Added a favicon. The app icon has a cleanly redrawn heart. The service worker cache moved to `mc-v2` and clears the old cache.

## Files

| File | Status |
|---|---|
| `index.html` | redesigned: new styles and markup; data, translations and logic unchanged |
| `sw.js` | caches the fonts; cache `mc-v2` |
| `manifest.webmanifest` | colours updated |
| `icon-192.png`, `icon-512.png` | redrawn |
| `fonts/*` | new (about 173 KB; SIL Open Font License) |

Atkinson writes zero with a slash (`0`) on purpose, so it is never confused with the letter O. That is why the placeholder number `00000 00000` looks unusual.
