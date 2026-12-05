# January 2027 build plan

## What counts as a finished chapter

Start with a question and a concrete example. Explain the underlying idea in plain language. Give each path a task, an example outcome and one optional resource with a reason to open it. Completion is voluntary. No quizzes or scores.

- User, 15–20 minutes. Save something usable today. Show how it contributes to the weekly project. Include a free route and sample inputs.
- Builder, 30–60 minutes. Ship a runnable experiment with starter files, a reference solution, expected behaviour and a failure case. Alternate small implementations with applications. Identify costs and prerequisites.
- Researcher, 45–90 minutes. Link the original paper, explain its contribution, suggest sections to prioritise and leave a notebook entry, figure or replication. Include a separate further resource.

## Editorial calendar

| January | Shared theme | User output | Builder work | Research arc |
| --- | --- | --- | --- | --- |
| 1–7 | Learning and prediction | Weekly planner assembled from daily plans, meals and lists | Rules, classification, prediction, tokenisation and attention | Turing through early transformers |
| 8–14 | Language and evidence | Personal study guide with checked sources | Search, prompting, retrieval and evaluation | Embeddings through retrieval and evaluation |
| 15–21 | Images and sound | Illustrated or narrated story | Image search, generation and transcription | Vision, diffusion and multimodal models |
| 22–28 | Tools and judgement | Reusable workflow for a recurring task | Tool use, failure testing and model comparison | Reasoning, agents and alignment |
| 29–30 | Independent project | Test and refine a personal toolkit | Finish and document an application | Adaptation and reasoning |
| 31 | Showcase | Share a favourite result | Publish a project and limitations | Paper 31 and a synthesis of the month |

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
