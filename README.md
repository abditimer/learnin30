# Learn AI in 30 Days

Starting 1 January 2027, join Abdi Timer for a month of AI projects, papers and stories. Choose a track each day.

| Track | What you do |
| --- | --- |
| **Everyday** | Make something useful with an AI tool. No coding experience needed. |
| **Builder** | Build a working project, inspect the code and test what happens when something goes wrong. |
| **Researcher** | Read one paper with Abdi. A line or two explains why it’s worth reading, followed by a link to the paper. |
| **Rogue** | See how far AI has come. Each day brings one surprising story in a line or two, then a link to read or watch it yourself. |

## What a day looks like

### Everyday and Builder · 30 projects and a showcase

Inspired by JavaScript30, the goal is to learn AI by making something every day. On 31 January, show what you made.

| Part | What happens |
| --- | --- |
| The idea | Meet one concept in plain English. |
| **Today’s project** | **Spend most of your time here.** Try a working example, build your own version step by step, test it and save it. |
| What happened? | Connect the result to the idea and explain what went wrong or surprised you. |
| So what? | Find another place where the same skill could help. |
| Keep going | Try a variation or follow a link to learn more. |

Choose a tool and a Low, Medium or High compute budget for these two tracks.

### Researcher and Rogue · one link a day

**Researcher and Rogue** continue through 31 January with the final paper and story. Both are short reading experiences without interactive demos, tool setup or compute settings.

**Discussion belongs on every track.** Share what you made or what you thought on X or LinkedIn, or message Abdi directly. Participation is optional.

## Run locally

With Node 22 and Python 3 installed, run `npm start` and open http://127.0.0.1:4173. Run `npm test` for calendar checks. No dependencies or account are required.

Switch tracks at the top of the page. Progress and compute preferences stay in this browser. The pound signs suggest relative effort and do not set billing limits.

## Contributing a day

The site provides copyable posts for X and LinkedIn, plus a link to Abdi’s LinkedIn profile. Readers choose what to send.

- Keep drafts private. Released days live in `challenges/DD/`. The build requires `title.txt`, `guide.json`, `user.html`, `builder.html` and `researcher.html`. Include the Rogue story in `rogue.html`. Older days can omit it. Start each reading fragment with an `h3` for its title, then a short introduction and a direct HTTPS link.
- In `guide.json`, keep `summary` short enough for X, use `challenge` for the longer LinkedIn exercise and describe `online`, `local` and `paid` routes. Published posts link to the challenge folder. Preview copies omit the link.
- Projects can include `opening.html` and `experiment.js`. Use reviewed HTML fragments, unique IDs across chapters and subheadings starting at h3. Link assets relative to the site root using the day directory.
- Run `npm run build` after each release to generate `dist/` for static hosting.

See [the January plan](PLAN.md). Code is [MIT licensed](LICENSE). Original lessons are [CC BY 4.0](LICENSE-content). Linked works belong to their authors.

Visual rules, including the paper-cut headings and daily plates, are in [DESIGN.md](DESIGN.md). For parallel work, see [agent assignments and contribution rules](AGENTS.md).
