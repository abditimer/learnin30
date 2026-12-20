# Design system: Folio, with paper-cut motion

The site follows the **Folio** editorial system (a small, carefully typeset book) and adds one signature move: **paper-cut type**. Headings fold open from a crease as you scroll, and every day opens with its own layered paper plate. Keep the look the site already has. Extend it with these rules rather than restyling.

Read this before touching `site/style.css`, `site/paper.js`, `site/plates.js` or any page layout. Site design owns these files (see [AGENTS.md](AGENTS.md)).

## Direction

- Give the headline and one original drawing comparable space. One short, useful sentence opens a page. No decorative labels that don't help the reader find their place.
- Use ink on paper. Primary actions are solid ink buttons. Avoid wrapping every paragraph in a panel.
- One signature move per page, repeated: the paper fold. Do not add a second.
- Dense product areas (forms, tools, info tables) keep the palette and voice but use conventional controls.
- All artwork is original. Folio, The Way of Code and claude.com are independent references only.

## Colour roles

Tokens live in `:root` of `site/style.css`. Set `data-theme="night"` on `<html>` for the night edition. Both themes keep the same meanings.

| Token | Paper | Night | Use |
| --- | --- | --- | --- |
| `--paper` | #F8F6EF | #20211D | Reading surface |
| `--vellum` | #EBE7DB | #32332C | Secondary surface, plate box, code |
| `--ink` | #26251F | #F4EFDF | Text, primary buttons |
| `--muted` | #68655B | #BDB9AB | Supporting text |
| `--clay` (`--accent`) | #A6442A | #F6A181 | Emphasis, links, focus, the italic phrase |
| `--ember` | #C75B38 | #EF8864 | Illustration and ornament only |
| `--sage` | #717E68 | #A1B299 | Secondary illustration only |

Never hard-code a colour in CSS or JS. Use a token (canvas code reads them with `getComputedStyle`). Test contrast on the real surface. Colour never carries state alone: pair it with weight or shape.

## Type and layout

- Display and prose: Cormorant Garamond (bundled). The stack also names Newsreader, the Folio face, so adding it later needs no CSS change. Interface text: system sans (DM Sans in the stack). Mono-style labels are small, spaced and only for indexing (`Plate 07 · Contour`).
- One italic clay phrase per title where the voice turns (`Learn AI <em>in 30 Days</em>`).
- Prose measure about 64ch. 8 px base spacing. Chapters separated by space or a 1 px rule. 10 px radius (`--radius`) on actions and contained examples.
- Targets are at least 44 × 44 px. Keyboard focus ring stays visible (`:focus-visible`).

## Motion: paper-cut type

The effect is declarative CSS driven by one number, `--p` (0 to 1), written by `site/paper.js`.

| Piece | Behaviour | Marked by |
| --- | --- | --- |
| **Fold** | Each word is split at its middle crease. The top half tilts back and the bottom half tilts forward (`rotateX`, up to 92°), then both lie flat with a soft paper shadow. Words open one after another. Scroll-linked and reversible. | Headings: `.cover h1`, `article h2`, `.project > h3`, `.lesson h3`, `.guide h1/h2` |
| **Cover intro** | The cover title folds open once on load (1.7 s). | `.cover h1` |
| **Read** | The idea paragraph deepens word by word from 24% to full ink. Finishes even near the page end. | `.takeaway` |
| **Reveal** | Blocks fade in and rise 27 px over 850 ms with `--ease`. Siblings stagger by 95 ms. Visible without JavaScript. | `data-reveal`, added by `paper.js` |
| **Plate** | A shadow box of stacked paper layers that build up, trace and drift in parallax as the plate crosses the screen. | `.plate` |

How the fold works: `.cw` wraps a word. `.t` is the real text clipped to its top half. `.b` is a hidden (`aria-hidden`) clipped copy of the bottom half. Headings also get an `aria-label` with the full text. All words stay in the document.

### Rules for the effect

- Use it on headings and short featured passages, never on body paragraphs or controls.
- Never gate an action on animation. Native scrolling and focus are untouched.
- No continuous animation loop. Work happens on scroll, with one `requestAnimationFrame` batch.
- To add the effect to a new element: add a selector to `CUT` or `READ` in `paper.js`. Do not set `--p` yourself.
- Elements replaced by app code (`textContent`, `innerHTML`) are re-split on the `modechange` event. Fire that event after any re-render.
- Reduced motion (system setting or the reader's toggle in the footer) sets `--p: 1 !important`, so everything shows finished at once. Verify it after every change.

## Every day has its own plate

Each chapter shows `plateHTML(day)` from `site/plates.js` under its title: an original paper-cut composition with a cut numeral and an index line. Ten designs rotate so the first ten days are all different and neighbours never match. Every day gets its own seed, palette rotation and layout.

| Design | Entrance |
| --- | --- |
| Contour | Terraced layers swell outward and the contour lines trace |
| Folded waves | Bands slide in from alternating sides |
| Petals | Rings rotate open |
| Ridges | Mountain layers rise |
| Orbits | Rings sweep round and trace |
| Fan | Leaves swing up from the spine |
| Fold | Tessellated triangles settle |
| Shell | Nested discs spiral in |
| Constellation | Cut stars pop in by size |
| Ribbons | Ribbons trace across |

To give one day a hand-made plate instead, add a function to the `BUILD` table in `plates.js` and map the day to it in `motifFor`. Keep the same contract: return layers back to front, use only colour tokens, give trace layers `pathLength="1"`. Keep a plate light (under about 12 KB) and decorative (`aria-hidden`). `npm test` checks that every day is distinct.

## Components

- **Navigation.** Underline the current track. The chapter index marks the current day with colour and weight.
- **Actions.** Solid ink button for the primary action. Chips and toggles show selection with contrast and weight.
- **Reader preferences.** Footer buttons: paper or night edition, reduce motion. Stored as `2027/theme` and `2027/motion`.
- **Reading view.** Keep close controls visible, trap focus while open, restore focus on close.
- **Forms.** Conventional: labels, visible focus, plain error recovery.

## Before handoff

- Check narrow and wide layouts, both editions, long titles and larger text.
- Scroll up and down. Follow a direct chapter link (`#day-07`). Switch tracks and reload.
- Confirm the last word and the last drawing are complete before the page ends.
- Turn on reduced motion and check nothing is missing. Check `npm test` and `npm run build`.
- Keep the first viewport readable on load.

## Source guidance

This file distils two briefs kept outside the repo: the Folio editorial design system and a motion-studio field guide. From the field guide we keep: choose what moves, how fast and which transition repeats, and give each project one signature move (here, the fold). Watch finished work muted at phone size, and compare poster, loop and film side by side for a shared detail. Set the rhythm before the cuts. Check fonts, footage and artwork licences before shipping. Newsreader and DM Sans are SIL Open Font License; keep their notices if you bundle them (see `site/FONT-LICENSE.txt`).
