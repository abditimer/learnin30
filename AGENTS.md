# Working on 30 Days with AI

Read [README.md](README.md) for the current site and [PLAN.md](PLAN.md) for the January 2027 schedule. The course has **31 days**, including the showcase. These rules apply when working from the public project root. Pass them to agents working directly in the separate private studio repo.

## One clean scroll

This is the site’s original goal and it comes first. **January is one book on one page: a single continuous scroll from the cover through every released day.**

- Keep every released day in the document, in order. Never show one day at a time, and never split days into separate pages, tabs, carousels or pagination.
- The day index, `#day-07` links and older `#builder/03` links jump to a place in that scroll. Switching tracks keeps the reader on the same day.
- Keep it clean. Add a panel, bar, popover or control only when a reader can’t finish the day without it, and prefer removing one.
- The tool guide (`site/tools.html`) is reference material and may stay a separate page.

A change that breaks this rule needs Abdi’s explicit approval first.

## Divide the work before editing

1. Check `git status --short` in each repo you will touch. Read the relevant files and existing changes. Leave unrelated work intact.
2. In the shared task or coordinating chat, claim a lane, outcome, exact files, dependencies and acceptance check. The coordinator keeps the assignments together and names one person to integrate shared edits. Avoid a shared status file that everyone must edit.
3. Give each file one writer at a time. Split content by day, then by profile if needed. If two tasks need the same file, agree on the interface first and send the change to its owner or sequence the edits. Separate branches alone do not resolve overlapping ownership.
4. Hand off the files changed, checks run and results, remaining decisions and who needs to act. The integrator checks the combined result. Keep private examples and draft links in private handoffs.

## Keep the main documents in sync

Every agent owns the documentation impact of its changes. Before finishing, compare the changed behaviour or content with the relevant source documents and update them in the same work session. Read the existing text and diffs first to preserve other work.

- **Curriculum or daily projects** — Update the private `studio/CURRICULUM.md` when a day’s topic, project, learning goal, sequence or deliverable changes. Check dependent days, their `guide.json` and the showcase. Update `studio/README.md` when its examples, readiness notes or instructions change. Update `studio/LAUNCH.md` when milestones, review criteria or release procedures change.
- **Course scope or reader experience** — Update the public `README.md` for changes to tracks, dates, setup, tools, progress, project format or commands. Update `PLAN.md` for changes to the editorial schedule, track definitions or release design. Update `DESIGN.md` for changes to visual rules, components, motion or accessibility behaviour.
- **Implementation** — Check the relevant docs when changing `site/`, build scripts, tests or configuration. Update documented commands, file formats, defaults and examples wherever the implementation changes them. Check the corresponding private instructions when they are available.
- **Private boundaries** — Keep unpublished curriculum details, draft links, credentials and approval records in the private studio. Public docs may describe the general process and released material. If the private checkout is unavailable, flag the exact documents and changes needed in the handoff.

Coordinate shared document edits with their owner before writing. If another agent owns a document, send the required change to that owner and have the integrator verify it was applied. At handoff, list the documents checked and updated, or explain why no documentation change was needed. Check links and examples after editing.

Example assignment for a single day

| Owner | Scope | Done when |
| --- | --- | --- |
| Day 07 editor | Shared title, guide, opening and experiment | The projects work, the paper and story links open, and the day previews |
| Day 07 Builder writer | `studio/07/builder.html` and agreed sample files | The example runs and the failure case is reproducible |
| Reviewer | Read-only review of Day 07 | Reports broken links, inaccurate claims and confusing steps to the owners |

## Choose a lane

| Lane | Owns | Coordinate with |
| --- | --- | --- |
| Operations for Abdi | Approval checklist, release calendar, admin tools, hosting, recovery, social drafts and release verification | Abdi controls approval and publication. Keep credentials, private tooling and draft status outside the public site. |
| Site design | Full experience from cover through navigation, chapters, progress, tools and mobile layouts in `site/`. Follow [DESIGN.md](DESIGN.md): Folio tokens, paper-cut type and one plate per day | Agree on shared HTML, CSS, art and interaction files with setup and platform owners. Check keyboard use, focus, contrast, narrow screens, night edition and reduced motion. |
| Daily content | Private `studio/01/` through `studio/31/`, one day editor per day | Agree on the project, paper and story before writers start. Coordinate recurring projects across days. |
| Setup and tooling | Getting started, project logs, GitHub walkthroughs, tool choices and `site/tools.html` and `site/tools.js` | Test with a first-time reader. Coordinate shared styles and saved preferences with design. |
| Platform and integration | `build.js`, `calendar.js`, tests, edition format, routing and browser storage in `site/app.js` | Agree on file formats and compatibility with content, design and operations before changing them. |
| Review and other work | Fact checks, accessibility, privacy, licences, broken links and new proposals | Report findings with steps to reproduce. For work outside these lanes name an owner, files and a check before editing. |

## Write a day

Use the private curriculum and existing guide when available. If the studio is missing, keep unpublished writing out of the public repo. The day editor owns `guide.json` (plain text fields `summary`, `challenge`, `online`, `local`, `paid`), optional `opening.html`, optional `experiment.js` and shared assets. Add `title.txt` once the three required fragments exist. Its presence triggers preview validation.

Follow these three formats. Every fragment needs a relevant HTTPS link. Use reviewed HTML, start subheadings at h3, keep IDs unique across days and profiles, and link assets from the site root using the day directory.

### Builder

Days 01–30 are a shared challenge. Abdi builds his own version alongside readers using the same brief. Choose one small thing to make with an AI and one important AI concept the reader can see in action. Rotate contexts across sales, operations, art and daily life. Day 31 is a showcase of three existing pieces with one 60-second demo, including a mistake and fix. A private showing counts.

- Write a one or two sentence `summary` naming the result and concept. The site shows it as Today’s challenge before the illustration. Write `challenge` as a short brief readers can give their own AI. Include a concrete test with an observable outcome. Use a plain text `test` field for a separate Try it line. The site copies this with the prompt, scope and budget. Leave room for different solutions.
- Supply the three build sizes below. The site displays the brief and chosen scope. In `builder.html`, help readers personalise, test and save their result. Explain the concept through what they observed and link to a useful source. When both scopes and an opening are present, the site groups the opening and Builder fragment in the optional worked example. Keep the core challenge and test self-contained. Keep it short. No fixed heading sequence or compulsory tutorial, custom demo or starter app. Label any supplied simulation clearly.
- Abdi records his tool, budget, result and one thing he changed. Use his actual attempt for any comparison. Keep draft records private and never invent an outcome. Readers may share or keep their work private.

### Researcher and Discover

Choose these independently of the project, including on Day 31. Keep each entry to one or two lines followed by a direct link.

- **Researcher** (`researcher.html`) is a reading club. Choose one timely or influential paper, explain what makes it interesting now and link to the paper. No required notebook, replication or assignment.
- **Discover** is for readers who want to be convinced. Vary the topics freely and welcome Abdi’s own finds. Lead with one surprising, verified use of AI and link to the article or video that shows it. Check the original source and distinguish a partial result from solving the whole problem.

Use **Discover** in copy, `discover.html` for stories and `discover` for the track key. Preserve legacy rogue and rouge filenames, links and saved progress as read fallbacks. Test a day with a story and a legacy day without one. Verify the fallback and hidden completion control.

### Interface and discussion

- Show the tool chooser, token budget slider, budget guidance and interactive demos only on Builder. When switching to Researcher or Discover, omit project instructions and demos, including shared openings and experiment scripts.
- End **every track** with a short invitation to share on X, discuss on LinkedIn or message Abdi directly. Keep these controls separate from the one or two lines of reading copy. Invite project readers to share what they made and other readers to share their thoughts. Use verified destinations and let readers decide whether to post.
- Keep completion voluntary and progress separate per track. Check the controls and discussion links after switching tracks on desktop and mobile.

### Token budgets for projects

For Days 01–30 add a `scopes` object to `guide.json` with three plain text fields. Each describes a bigger version of the same project with the same concept and core test. Each is complete on its own. Extra runs alone do not count as a bigger build.

- `low` (2,000 tokens). Aim for 5–15 minutes in a free browser chat without coding. Save one useful thing, such as a self-contained HTML page made with ChatGPT.
- `medium` (10,000 tokens). Add a meaningful capability such as editable inputs, saved state or export.
- `high` (50,000 tokens). Make a complete tool someone else can use. Offer deployment where useful, with a local stopping point. Describe account, hosting, cost, privacy and shutdown steps before any live work.

These are suggested totals for prompts and replies including revisions. Set limits in the chosen tool. When usage is hidden, follow the scope and stop once the test passes. Online, local and paid describe access separately. Keep the slider in `site/app.js`, tool guide and docs aligned. Legacy guides can omit `scopes`. Day 31 needs no new build or token target.

## Help readers get started

Offer a browser-only path and optional local or hosted tools. Explain account, cost, privacy and installation requirements. Explain that site progress stays in the browser. Give readers a portable log they can copy into notes or a project README.

```md
| Day | Profile | Question | Tool and budget | What I tried | Result or file | Next change |
| --- | --- | --- | --- | --- | --- | --- |
```

For an optional GitHub project, walk through creating a repo, choosing visibility, writing the goal and run steps in a README, saving a first example, committing a change and checking the history. Use sample data. Exclude credentials, private inputs and generated files. Offer a dated local folder as an alternative.

## Verify and release

- Check documentation links and examples. For code changes run `npm test` and `npm run build`. For draft changes run `node build.js --preview`. Use `npm run preview` for browser checks on port 4174 and `npm start` for public checks on 4173. Restart after edits. Coordinate builds in a shared checkout because each rebuild clears its output directory.
- For UI changes check the affected paths on desktop and mobile, switch profiles and reload to verify progress. A public build with zero released days does not test lesson rendering.
- Never edit generated `dist/` or `preview/`. Never deploy preview. The build copies all of `site/` and entire included day folders. Inspect the file list and copy only approved material into `challenges/DD/` when due. A date check cannot hide files committed to a public repo.
- Follow [the release plan](PLAN.md#release-design). Keep release, deployment and external posts separate from authoring. Act only within Abdi's authorization. Verify live links and downloads and record the released revision for recovery.
