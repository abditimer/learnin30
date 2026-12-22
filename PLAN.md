# January 2027 build plan

## What counts as a finished chapter

Completion is voluntary. No quizzes or scores.

- Builder. Abdi and readers each build their own answer to one small daily challenge with their AI. Keep the free version within 5–15 minutes. Rotate examples across sales, operations, art, home and other contexts.
- Researcher. Choose one interesting, timely or foundational paper and explain its relevance in a sentence.
- Discover. Mix surprising finds across fields, including Abdi’s picks. Verify each claim and link straight to the source.

Every project should leave readers with something they can show, one change they can explain and a copy they can keep. Supply sample inputs when earlier work would otherwise be needed. Keep the two reading tracks independent through Day 31.

## Editorial calendar

| January | Focus | What to keep |
| --- | --- | --- |
| 1–7 | Agent harnesses, creative projects, tool use, evaluation and memory | A working creation, a tested revision and a reusable brief |
| 8–14 | Cost, reasoning effort, retrieval, files and evidence | A decision traced to a source or calculation |
| 15–21 | Skills, connections, permissions, local models and testing | A portfolio and a reusable guide with checks |
| 22–28 | Workflows, delegation, scheduled runs and bounded improvement | A creative campaign and a workflow that recovers from failure |
| 29–31 | Integration, testing and showcase | One tool someone else can use and a gallery of three builds |

Days 01–30 each teach one important AI concept through a project. Give a short brief, one test and something to save. Scale the same result from a single file (2,000 tokens) through an extra feature (10,000) to a complete app with optional deployment (50,000). These are planning targets across prompts and replies. Any size counts. Abdi keeps his own attempt and a note about what changed. Day 31 showcases three existing projects and one 60-second demo.

Keep individual chapter drafts private until release. Recheck current model reports and tool access before publishing. Pair lab claims with a practical test and an independent source where possible.

## December milestones

- **5–7 Dec.** Review the curriculum, confirm the launch details and select pilot readers.
- **8–12 Dec.** Build and test the opening three chapters with all three tracks.
- **13–16 Dec.** Finish the first week and settle the reusable chapter format.
- **17–26 Dec.** Prepare days 8–21. In parallel, configure hosting and rehearse scheduled and manual publishing.
- **27–30 Dec.** Finish days 22–31. Review code, sources, downloads and social previews.
- **31 Dec.** Verify the public cover, tool guide, first release and recovery procedure.

Aim to finish the full month in December. The minimum launch target is seven approved days and a rolling seven-day production buffer.

Each release includes one challenge or the final showcase, a paper and a Discover story. The author checks current claims and approves each revision before release. Share the daily summary on X and the expanded challenge on LinkedIn after verifying the public links.

## Release design

Keep drafts in a separate private repository. Only the public site and released material belong here. The build also checks the UTC date. January in London uses UTC.

Implement a private scheduled workflow with a manual trigger. At 07:10 UTC each January morning, find missing approved days up to today. Validate all three tracks and explicitly approved assets. Copy each day into challenges/DD, test, commit, tag and publish a GitHub release. Deploy only dist from the public repository. Check the live chapter and its downloads. Retry missing steps without duplicating releases. Alert the maintainer on failure. Keep earlier chapters accessible after January.

The release workflow and hosting are pending. Until automation is verified, publish manually using the same sequence.
