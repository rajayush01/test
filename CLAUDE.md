# CLAUDE.md: Suzlon Brand Centre

Vite + React 18 + TypeScript + react-router. Internal brand portal: guidelines, assets, templates.

- All copy lives in `src/content/*.ts`; components contain no strings. Unknown facts use `TBF('what is needed')`.
- Media paths in content are relative to `images-source/` and resolve through `src/generated/media.json` (from `npm run media`). Never reference `public/media` directly.
- After changes run `npm run build` (content check + tsc + vite build) and report the result.
- Styles in `src/styles/global.css`; colours from `suzlon-tokens.css` (teal #007078, yellow #FFC600, beige #F8F4E1, ink #12242A). No amber text on light backgrounds. Chamfered top-right corners via clip-path. Two-tone focus ring.
- Keep the brand copy verbatim. Flag apparent errors to the user instead of correcting them.
- Deep links: `#<hub-slug>--<item-slug>` selects a guideline tab (see `src/lib/search.ts`).

## Text and image order (approved 2 Dec 2026)
- **Text above images:** the rule or principle (`intro`). State it first so readers know what to look for; one explanation above a row, grid or slideshow of examples instead of repeating it per image.
- **Text below images:** captions and asset labels (`captions`): titles, sizes, colour codes, file specs, usage notes, and Do / Don't labels with their reason. Card grids put the title under the thumbnail.
- Keep below-image text to 1–2 short lines; anything longer is rule text and goes above.
- Keep clear spacing between an image and its text, and use the same order across similar sections (logo rules, photography do/don'ts, etc.).


## Features added 2 Dec 2026
- Menu and homepage cards: Good name first, task details as the subheading (`site.nav[].detail`, `home.tasks[].need`).
- Search: rotating examples (`site.search.examples`), full results page at `/search?q=` (Enter or "See all results"); filler words ignored (`STOP` in `src/lib/search.ts`).
- Analytics: `src/lib/track.ts` counts downloads, searches, no-result searches and "Was this page helpful?" answers. No cookies or IDs; off until `site.analytics.endpoint` is set (or a Plausible script is present).
- Logo chooser: `chooser` on the Logo item in `identity.ts`; files in `public/downloads/logo/` (unzipped logo pack).
- Photo library: `gallery.photos` (Good Work Gallery, `#photo-library`, `?photos=<category>`). A photo is downloadable only once its `rights` is set.

## Spelling
- UK English in all visible copy (colour, centre, behaviour, organise, standardised, specialised, licence as a noun). Keep US spellings only in file and folder names, URLs, proper names (e.g. "Open Font License") and search synonyms.
