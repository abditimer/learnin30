# January 2027 build plan

## What counts as a finished chapter

Open with something the reader can change. Give one short task, a concrete finish line and optional detail for the theory and further reading. Completion is voluntary. No quizzes or scores.

- Everyday User, 15–20 minutes. Make something useful with a free route and sample inputs.
- Builder, 30–60 minutes. Run an experiment, inspect working source and test a failure case.
- Researcher, 45–90 minutes. Read one paper, vary one condition and record the evidence.

## Editorial calendar

| January | Focus | What to keep |
| --- | --- | --- |
| 1–7 | Inference, training, alignment and reasoning | A first app and a comparison of model behaviour |
| 8–14 | Providers, research, documents, voice and video | A source-backed brief and an edited clip |
| 15–21 | Local and always-on agents, connectors and skills | A reusable skill tested on unfamiliar examples |
| 22–28 | Coding, multi-agent systems, automation and recursive self-improvement | A working app and a scheduled workflow |
| 29–31 | Delegation, evaluation and reflection | A finished project with a before-and-after comparison |

Keep individual chapter drafts private until release. Recheck current model reports and tool access before publishing. Pair lab claims with a practical test and an independent source where possible.

## December milestones

- **5–9 Dec.** Review the first chapter on phone and desktop. Try it with one reader from each audience. Finalise the 31 questions, paper citations and weekly project briefs.
- **10–16 Dec.** Finish days 1–7. Add an interactive demonstration shared by all paths. Set up static hosting and rehearse a release in a disposable checkout.
- **17–23 Dec.** Finish days 8–21. Check links, accessible alternatives, starter code and free tool options. Reuse illustrations where the same interaction teaches several ideas.
- **24–28 Dec.** Finish days 22–31. Run every example from a clean checkout. Check keyboard navigation, narrow screens and reading times.
- **29–31 Dec.** Publish the cover and index. Verify the public files contain no drafts. Rehearse missed-day recovery and confirm the first scheduled run.

## Release design

Keep drafts in a separate private repository. Only the public site and released material belong here. The build also checks the UTC date. January in London uses UTC.

Implement a private scheduled workflow with a manual trigger. At 07:10 UTC each January morning, find missing approved days up to today. Validate all three lessons and explicitly approved assets. Copy each day into challenges/DD, test, commit, tag and publish a GitHub release. Deploy only dist from the public repository. Check the live chapter and its downloads. Retry missing steps without duplicating releases. Alert the maintainer on failure. Keep earlier chapters accessible after January.

The release workflow and hosting are pending. Until automation is verified, publish manually using the same sequence.
