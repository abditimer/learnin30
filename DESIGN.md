# Design system: Folio, with paper-cut motion

The site follows the **Folio** editorial system (a small, carefully typeset book) and adds one signature move: **paper-cut type**. Headings fold open from a crease as you scroll, and every day opens with its own layered paper plate. Keep the look the site already has. Extend it with these rules rather than restyling.

Read this before touching `site/style.css`, `site/paper.js`, `site/plates.js` or any page layout. Site design owns these files (see [AGENTS.md](AGENTS.md)).

## Direction

- **One clean scroll.** The cover and every released day are one continuous page. See [the rule in AGENTS.md](AGENTS.md#one-clean-scroll).
- Give the headline and one original drawing comparable space. One short, useful sentence opens a page. No decorative labels that don't help the reader find their place.
- Use ink on paper. Primary actions are solid ink buttons. Avoid wrapping every paragraph in a panel.
- One signature move per page, repeated: the paper fold. Do not add a second.
- Dense product areas (forms, tools, info tables) keep the palette and voice but use conventional controls.
- All artwork is original. Folio, The Way of Code and claude.com are independent references only.

## Colour roles

Tokens live in `:root` of `site/style.css`. Set `data-theme="night"` on `<html>` for the night edition. Both themes keep the same meanings. The paper edition keeps the site's original cream paper and navy ink (below); the night edition uses the Folio values.

| Token | Paper | Night | Use |
| --- | --- | --- | --- |
| `--paper` | #FBFAF5 | #20211D | Reading surface |
| `--vellum` | #EFEDE5 | #32332C | Secondary surface, plate box, code |
| `--ink` | #1D2940 | #F4EFDF | Text, primary buttons |
| `--muted` | #565A60 | #BDB9AB | Supporting text |
| `--clay` (`--accent`) | #AE4125 | #F6A181 | Emphasis, links, focus, the italic phrase |
| `--ember` | #C34B2D | #EF8864 | Illustration and ornament only |
| `--sage` | #717E68 | #A1B299 | Secondary illustration only |

Never hard-code a colour in CSS or JS. Use a token (canvas code reads them with `getComputedStyle`). Test contrast on the real surface. Colour never carries state alone: pair it with weight or shape.

## Type and layout

- Display and prose: Cormorant Garamond (bundled). The stack also names Newsreader, the Folio face, so adding it later needs no CSS change. Interface text: system sans (DM Sans in the stack). Small spaced capitals are kept for one label only, the day index above each title (`Day 07`). Everything else (buttons, form labels, prompts) is written in sentence case.
- One italic clay phrase per title where the voice turns (`Learn AI <em>in 30 Days</em>`).
- Prose measure about 64ch. 8 px base spacing. Chapters separated by space or a 1 px rule. 10 px radius (`--radius`) on actions and contained examples.
- Targets are at least 44 × 44 px. Keyboard focus ring stays visible (`:focus-visible`).

## Motion: paper-cut type

The effect is declarative CSS driven by one number, `--p` (0 to 1), written by `site/paper.js`.

| Piece | Behaviour | Marked by |
| --- | --- | --- |
| **Fold** | Each word is two sheets joined at a crease. They unfold in turn with a small random tilt, then rest on a stack of thin edges (the paper's thickness) and a soft drop. Plays once as the heading arrives. Odd days crease horizontally, even days vertically. | Big titles only: `.cover h1`, `article h2` (day titles), `.guide h1`. Section headings stay flat ink. |
| **Cover intro** | The cover title folds open once on load (1.7 s), with ember-tinted edges. | `.cover h1` |
| **Read** | The idea paragraph deepens word by word from 24% to full ink, scrubbed by scroll position. Finishes even near the page end. | `.takeaway` |
| **Reveal** | Blocks fade in and rise 27 px over 850 ms with `--ease`. Siblings stagger by 95 ms. Visible without JavaScript. | `data-reveal`, added by `paper.js` |
| **Plate** | A shadow box of stacked paper (soft and tight shadows, lit edges, grain, inner box shadow). Layers build up once on arrival, then drift in parallax with scroll and the mouse. Sparse designs sit in a dark box. | `.plate` |

How the fold works: `.cw` wraps a word. `.t` is the real text clipped to its top half. `.b` is a hidden (`aria-hidden`) clipped copy of the bottom half. Headings also get an `aria-label` with the full text. All words stay in the document.

### Rules for the effect

- Use it on the big titles and the one featured idea passage, never on section headings, body paragraphs or controls.
- Never gate an action on animation. Native scrolling and focus are untouched.
- No continuous animation loop. Headings and plates play once on arrival; only the Read passage and plate parallax follow scroll, in one `requestAnimationFrame` batch.
- To add the effect to a new element: add a selector to `CUT` or `READ` in `paper.js`. Do not set `--p` yourself.
- Elements replaced by app code (`textContent`, `innerHTML`) are re-split on the `modechange` event. Fire that event after any re-render.
- Reduced motion (system setting or the reader's toggle in the footer) sets `--p: 1 !important`, so everything shows finished at once. Verify it after every change.

## Every day has its own plate

Each chapter shows `plateHTML(day)` from `site/plates.js` under its title: an original paper-cut composition with a cut numeral, cropped to a wide banner (about 3:1 on desktop, 2:1 on narrow screens) so the reading comes back quickly. No caption under it. Ten designs rotate so the first ten days are all different and neighbours never match. Every day gets its own seed, palette rotation and layout.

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

## Cover: choose a track

The cover replaces the old canvas drawing with three stick figures (`.stage` in `site/index.html`): Builder (laptop and phone), Researcher (open book) and Discover (dancing). Each is a button that does the same as the header track buttons. In Builder, put a short, centred “Today’s challenge” summary in full ink before the plate (“The showcase” on Day 31). Follow the plate with the tool and token target, the prompt for that size, a copy button and the Try it check. Keep the longer walkthrough and demo in a native disclosure. Omit these project elements on reading tracks. The chosen track gets the underlined name; the solid **Day 1 · …** button sits below, followed by a short personal invitation. On wide screens the header's track buttons are hidden while the cover is showing (`body.on-cover`, set by `updateMargin` in `app.js`), so the choice is offered once. On narrow screens the header stays, because hiding it would leave a gap above the day row.

- Figures are inline SVG using colour tokens only. They stay at their rest pose and loop a short action (wave, type, turn a page, dance) only while chosen, hovered or keyboard-focused. This is the one place a continuous loop is allowed, because it is the control's own feedback and covers a small area.
- Reduced motion (system or footer toggle) stops every loop. The chosen state still shows by underline.
- Keep the cover readable without animation. Labels never rely on the figure alone.

## Components

- **Navigation.** One continuous scroll from the cover through every released day, with a 1 px rule between days. `#day-07` jumps to Day 7, and older `#builder/03` links still open the right track and day. Underline the current track. The chapter index follows the scroll and marks the day being read with colour and weight. There is no previous or next pager.
- **Actions.** Solid ink button for the primary action. Chips and toggles show selection with contrast and weight.
- **End of a day.** One row under a rule: an italic prompt (“What did you make?” or “What stood out to you?”), then `Copy for X · Copy for LinkedIn · Message Abdi ↗` and a bordered **Mark as done** toggle on the right (**✓ Done** when set). Builder uses `2027/project/DD`, falling back to completion on either old project track. Discover uses `2027/discover/DD` with rogue and rouge fallbacks. Researcher is unchanged.
- **Tool and budget.** No floating bar. Show the selected tool, level, token target and scope together at the start of the brief, including for local examples. Use the existing slider with text labels instead of price symbols. Omit the budget on Day 31. **Change** opens the single `#setup` popover with the tool picker, the budget dial and **Done**. Escape or a click outside closes it.
- **Reader preferences.** Header Light/Dark toggle (always visible) and footer buttons for paper or night edition and reduced motion. Stored as `2027/theme` and `2027/motion`.
- **Reading view.** Keep close controls visible, trap focus while open, restore focus on close.
- **Forms.** Conventional: labels, visible focus, plain error recovery.

## Before handoff

- Check narrow and wide layouts, both editions, long titles and larger text.
- Scroll from the cover through several days, then use the chapter index. Follow a direct chapter link (`#day-07`) and a legacy one (`#builder/03`). Switch tracks mid-day and reload.
- Confirm the last word and the last drawing are complete before the page ends.
- Turn on reduced motion and check nothing is missing. Check `npm test` and `npm run build`.
- Keep the first viewport readable on load.

## Source guidance

This file distils two briefs kept outside the repo: the Folio editorial design system and a motion-studio field guide. From the field guide we keep: choose what moves, how fast and which transition repeats, and give each project one signature move (here, the fold). Watch finished work muted at phone size, and compare poster, loop and film side by side for a shared detail. Set the rhythm before the cuts. Check fonts, footage and artwork licences before shipping. Newsreader and DM Sans are SIL Open Font License; keep their notices if you bundle them (see `site/FONT-LICENSE.txt`).
