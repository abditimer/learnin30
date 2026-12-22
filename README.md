# 30 Days with AI

**30 projects. One showcase. 1–31 January 2027, with Abdi Timer.**

Pick a reason to spend a little time with AI today.

- **Builder** — I’ll take on the same challenge as you each day. Bring your AI and make 30 small projects with me.
- **Researcher** — one paper worth reading today, with a short note on why it matters.
- **Discover** — something that made me stop and say, “AI can do that?” Follow the link and see for yourself.

On the cover each track is a small animated figure. Choose one to see the track description and, once the book opens, its Day 1 link. Switch whenever you like.

If you’re building this month, keep the versions you like. By the showcase you’ll have a collection of projects and a story behind each one.

[Get started](#your-first-five-minutes) · [Choose a track](#three-ways-to-join) · [Keep a project log](#keep-a-project-log) · [Run the site](#run-the-site-locally)

## Your first five minutes

1. Pick a track and open any released day.
2. On Builder, choose a token budget. Use **Copy prompt** to take the brief, chosen scope, test and token target to your AI. Paste it yourself. Change one detail to make it yours and run the suggested test.
3. Save something you can use or show. Here to read? Follow the paper or story link and share what caught your attention if you like.

The course starts on 1 January. The whole month is one page: scroll from the cover through each day, or jump with the day index. Chapters appear as they’re released and stay available. On **31 January**, pick three pieces for your gallery. Demonstrate one in 60 seconds, including the mistake that taught you the most. A private showing counts.

## Three ways to join

Switch whenever you like. Each track has its own optional completion button.

| Track | What you do | Time to allow |
| --- | --- | --- |
| **Builder** | Make and save a project for work, home or a creative pursuit. Explore the code if you like. | 5–15 minutes for the smallest version |
| **Researcher** | Read a timely paper or a landmark result that helps explain a current question. | At your own pace |
| **Discover** | Discover an unexpected use of AI in a short article, video or demo. The subject can change completely tomorrow. | A minute to start |

The two reading tracks continue through 31 January. You can share a project or a thought on X or LinkedIn, or contact Abdi directly. The site leaves posting to you.

## What you’ll learn

| January | The question behind the projects |
| --- | --- |
| 1–7 | How does an AI assistant turn my idea into something I can test, fix and use? |
| 8–14 | What does a better answer cost, and can I trace it back to a source or calculation? |
| 15–21 | Which instructions can I reuse, and what should an assistant be allowed to do? |
| 22–28 | Which tasks belong together, which can run in parallel and when should automation stop? |
| 29–31 | Can someone else use what I built without me standing next to them? |

Each day gives you one challenge and one AI idea to explore. Test your result, save it and keep a note of what changed. I’ll do the same. A working small version counts in full.

## Choose your tools

Start in a browser. No course sign-in, subscription or installation is needed for the embedded examples. Some demonstrations use prepared data or simulated runs. The chapter explains what runs in the browser and where you use your own assistant.

- **Online** — a free chat can help draft or revise a project. An account may be required and usage limits vary. Use the supplied examples before uploading anything personal.
- **Local** — downloaded HTML examples open in a browser. Running a model or a scheduled task on your computer may require software, memory and a machine that stays awake.
- **Paid** — optional capacity for more runs or larger inputs. Check the provider’s prices and set your own limit. The course slider cannot enforce a bill.

Choose a size for the same challenge. For example, try making a trip planner.

| Token target | What to build |
| --- | --- |
| Low · 2,000 | Ask ChatGPT or another free chat for one HTML file that checks whether an outing fits your time limit. |
| Medium · 10,000 | Add editable stops and save favourite trips. |
| High · 50,000 | Build a complete planning app, test it locally and optionally deploy it with sample data. |

Count prompts and replies across the whole build, including revisions. These are suggested targets. If your tool hides token counts, follow the description instead. Stop when your version works. The slider changes the brief and cannot limit usage or spending. Check [tools and costs](site/tools.html#cost) before starting.

## Keep a project log

Progress and tool preferences stay in this browser. Clearing site data or changing devices can lose them. Older Everyday and Builder links both open Builder. A completion on either counts until you undo it. Download your work separately. Copy this row into Notes or a project README and fill it in after each build.

| Day | Profile | Question | Tool and budget | What I tried | Result or file | Next change |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | Builder | Can a friend use it unaided? | Browser, Low | Removed my instructions | first-try.html | Add a hint |

A dated folder like `2027-01-01/` is enough. Keep the original and your revision so you can replay the difference.

<details>
<summary>Optional · Keep your work on GitHub</summary>

1. Sign in to GitHub, select **New repository**, give it a name and choose visibility. Choose private if you’re unsure. Add a README and create the repository.
2. Edit the README. Write what the project should do, how to open or run it and one input to try. Commit the change with a short message.
3. Use **Add file** to upload your first reviewed source example and fictional sample data. Leave out credentials, private inputs, generated output and other people’s work you lack permission to share.
4. Change one rule or example. Commit it with a message explaining why. Open the commit history and compare the two versions.
5. Before sharing, check the files and history for personal information. Publishing is optional.

</details>

## Run the site locally

From a checkout with Node 22 and Python 3, run `npm start` and open [the public edition](http://127.0.0.1:4173). No package installation is required. Before the first release you’ll see the cover and tool guide. Stop the server with Control-C.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the calendar, discussion and illustration checks. |
| `npm run build` | Generate the public edition from eligible released chapters in `challenges/DD/`. |
| `npm run preview` | For maintainers with the separate private studio, build and serve the draft edition on port 4174. |

Restart the server after edits. Builds replace their output folders. Never edit generated files or deploy the preview.

## Contributing a day

Read [AGENTS.md](AGENTS.md), the [January plan](PLAN.md) and the [design system](DESIGN.md). Keep unpublished work out of this repository. A date check cannot hide public files.

- Keep `builder.html` short. Give a test, a way to save the result and a plain explanation of the AI idea. Write the independent paper and story in `researcher.html` and `discover.html`. Every fragment needs a relevant HTTPS link. Older chapters can omit Discover. Legacy rogue and rouge filenames, links and progress still work.
- In `guide.json`, provide plain text for `summary`, `challenge`, `online`, `local` and `paid`. For each new build add `scopes` with `low`, `medium` and `high` descriptions. Write the challenge as a direct prompt. Put the finish check in an optional plain text `test` field to show it separately under **Try it**. The site shows the prompt and selected scope above any example. The showcase and legacy guides can omit scopes.
- Use optional `opening.html` and `experiment.js` for a demonstration. When a build has both scopes and an opening, the opening and Builder fragment appear together in **Explore a worked example**. A local iframe with class `playground` and a descriptive title can serve as a starter. Link assets from the site root using the day directory. Add `title.txt` last.
- Test the example on a narrow screen and with a keyboard. Check reduced motion, night edition, downloads, track switching and progress after reload. Review every file before release. The build copies the whole day folder.

Code is [MIT licensed](LICENSE). Original lessons are [CC BY 4.0](LICENSE-content). Linked works belong to their authors.
