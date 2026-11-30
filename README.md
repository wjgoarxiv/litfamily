<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/exports/litfamily-cover-motion-still.webp" /><img src="assets/brand/exports/litfamily-cover-motion.webp" width="100%" alt="LitFamily motion cover: a LIT status card in the sunset look. The word LITFAMILY in large pixel letters over a striped setting sun on a dark sea, the stage path interview, plan, work, review, done at the top, KEEP THE WORK LIT. in the corner, the seven hosts Claude Code, Codex CLI, Hermes Agent, OpenCode, Grok Build, Muse Code and Antigravity listed on either side of the sun, and the seven product names along the bottom row." /></picture></p>
<p align="center"><a href="assets/brand/exports/litfamily-cover-motion-still.webp">View the still frame</a></p>

# LitFamily

**Keep the work lit.**

**LitFamily makes AI coding agents check their own work before they say "done", and leave a note so the next session starts where this one stopped. It comes in seven versions, one for each agent, and you install only the one you use.**

You ask your agent for a feature. It writes the code and says it is finished, and a day later you find the tests never ran. You open a new session and explain the whole project again. With LitFamily the agent first writes down what "finished" means, tests the change, tells you what it checked and what it could not, and leaves a note the next session reads.

### Two ways to use it

**The easy way.** Write your request as usual and put `lit` at the start or at the end, for example `fix the date parsing bug in src/dates.js lit`. The agent sets the goal, tests, checks the result and reports what it checked. Grok Build and OpenCode start a little differently; [After you install](#after-you-install) has the line for each.

**The full workflow.** For a bigger job, go one step at a time; each step leaves a file the next one reads, and you can skip any step you do not need. In LitClaude the steps are typed like this, and each product's README shows its own spelling:

| Step | In LitClaude | What happens |
| --- | --- | --- |
| 1. Explore | `/litclaude:lit-brainstorm <question>` | Many options, scored, cut to a short list |
| 2. Clarify | `/litclaude:deep-interview <idea>` | The agent asks questions until the goal is clear |
| 3. Plan | `lit-crucible <approach>` or `/litclaude:lit-plan <task>` | Crucible attacks the approach first, then plans; lit-plan writes the steps and waits for your yes |
| 4. Build | `yes` to the plan, or `/litclaude:lit-loop <task>` | The agent works through it with tests and checks |
| 5. Review | `/litclaude:review-work` | A review in five lanes, findings first |
| 6. Hand off | `handoff` | Decisions and the next step, saved to a file |

<p align="center">
<img src="assets/brand/readme/badge-version.svg" alt="Release: npm" />
<img src="assets/brand/readme/badge-license.svg" alt="MIT license" />
<img src="assets/brand/readme/badge-family.svg" alt="Seven independent ports" />
<a href="https://doi.org/10.5281/zenodo.23964271"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.23964271.svg" alt="DOI 10.5281/zenodo.23964271" /></a>
</p>

**[Install](#install) · [What you can make](#what-you-can-make) · [See it work](#see-it-work) · [Quick start](#quick-start) · [Key features](#key-features) · [Commands and hooks](#commands-and-hooks) · [Links](#links) · [한국어](README_ko-KR.md)**

The workflow is the core, and it works on its own. While it runs, each product draws the work in its own host: a card that shows where the plan stands and what comes next, a goal that reads done only after its checks pass, and one list at the end for the steps it would not take alone. The pictures below are four of those screens. [What you can make](#what-you-can-make) shows one from every product, then the files the LitFamily extensions make and how to add them.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/card-threads.webp" width="400" alt="The LIT card in Claude Code: lit-loop paused at GREEN 2/5, start-work running at 3/6 beneath it, and three helper lanes running beside it." /><br /><sub>LitClaude · the LIT card</sub></td><td width="50%" valign="top"><img src="assets/showcase/codex-hud.webp" width="400" alt="The LitCodex card in a terminal window: lit-loop at work 2/5, the next task named, two helper lanes running, context and usage gauges, and a pixel sunset." /><br /><sub>LitCodex · the card in a second window</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/hermes-goal-card.webp" width="400" alt="The LitHermes goal card: PLAN, RUNS and REVIEW ticked, GATE current, proof 2/3, the run R001 and the gate CLOSED." /><br /><sub>LitHermes · a goal and its gate</sub></td><td width="50%" valign="top"><img src="assets/showcase/grok-status-line.webp" width="400" alt="The LitGrok status card in Grok Build: work 3/7 with the next task named, tests passing, two agents, context, model and branch, and a sunset." /><br /><sub>LitGrok · the status line</sub></td></tr>
</table>

## Install

Each product is its own npm package, written for one agent. Find the agent you already use, then run its line in a terminal. One product is all you need; none of them depends on another.

### Pick your agent

| Your agent | Product | Install command |
|---|---|---|
| Claude Code | [LitClaude](https://github.com/wjgoarxiv/litclaude) | `npm exec --yes --package @litfamily/litclaude -- litclaude install --yes` |
| Hermes Agent | [LitHermes](https://github.com/wjgoarxiv/lithermes) | `npx --yes --package @litfamily/lithermes -- lithermes install --yes --no-style` |
| Codex CLI | [LitCodex](https://github.com/wjgoarxiv/litcodex) | `npm exec --yes --package @litfamily/litcodex -- litcodex install` |
| OpenCode | [LitOpenCode](https://github.com/wjgoarxiv/litopencode) | `npm exec --package @litfamily/litopencode -- litopencode install` |
| Grok Build | [LitGrok](https://github.com/wjgoarxiv/litgrok) | `npm exec --yes --package @litfamily/litgrok -- litgrok install` |
| Muse Code | [LitMuse](https://github.com/wjgoarxiv/litmuse) | `npx @litfamily/litmuse install` |
| Antigravity CLI (`agy`) | [LitGravity](https://github.com/wjgoarxiv/litgravity) | `npx @litfamily/litgravity install` |

You need Node.js with npm and the agent itself. LitCodex asks for Node.js 22 or later and LitHermes for 18 or later. Each product's README explains what its installer changes, the questions it may ask, how to preview the changes first, and how to remove it again.

LitMuse and LitGravity require Node.js 20 or later. LitMuse is an independent community project, not affiliated with Meta.

### Let a coding agent install it

If you would rather hand the install to the coding agent you already use, paste this prompt into it. The agent works out which LitFamily product fits, then follows that product's own install steps, which are written for agents too.

```text
Install the LitFamily product that matches the coding agent I use.
1. Ask me which agent I want it for if you can't tell: Claude Code, Codex CLI, OpenCode, Hermes Agent, Grok Build, Muse Code or Antigravity CLI (agy). The matching products are LitClaude, LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse and LitGravity.
2. Open that product's README on GitHub (github.com/wjgoarxiv/<product name in lower case>) and follow the install prompt it gives for coding agents. Use only the official npm package @litfamily/<product name in lower case>.
3. Before you change anything, show me your plan and wait for my yes.
4. When it is installed, run the product's own check (doctor or status), tell me what was written and where, and tell me how to restart my agent so it loads.
```

If you use Claude Code, you can also install LitClaude from this hub's plugin marketplace, right inside Claude Code:

```text
/plugin marketplace add wjgoarxiv/litfamily
/plugin install litclaude@litfamily
```

Choose one of the two routes for LitClaude and stay with it, so the same plugin is never switched on twice. The marketplace gives you the plugin itself; the optional status line and host settings come from the npm installer. [More about the marketplace](docs/marketplaces.md).

### After you install

- **Claude Code** — [LitClaude](https://github.com/wjgoarxiv/litclaude): Start a project conversation with `lit`.
- **Hermes Agent** — [LitHermes](https://github.com/wjgoarxiv/lithermes): Restart the Hermes CLI or gateway, check that the plugin and its skills loaded, then start with `lit`.
- **Codex CLI** — [LitCodex](https://github.com/wjgoarxiv/litcodex): Start a project conversation with `lit`.
- **OpenCode** — [LitOpenCode](https://github.com/wjgoarxiv/litopencode): Restart OpenCode, press **Tab**, pick the `lit-loop` agent, and describe the task.
- **Grok Build** — [LitGrok](https://github.com/wjgoarxiv/litgrok): Run the installer inside the project you want to try (the files land in its `.grok/` folder), review hook trust, then invoke `/litwork`.
- **Muse Code** — [LitMuse](https://github.com/wjgoarxiv/litmuse): Approve its hooks and agents, run its `doctor`, then start a Muse project conversation with `lit`.
- **Antigravity CLI (`agy`)** — [LitGravity](https://github.com/wjgoarxiv/litgravity): Run its `doctor`, then start with `lit` in your project. Execute an approved plan with `lit start plans/<slug>.md`.

> [!NOTE]
> **Released on npm.** All seven products are published under the `@litfamily` npm scope. The versions and release commits are listed in [release status](docs/release-status.md).

The same commands appear on each npm page: [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) · [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) · [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) · [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) · [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) · [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) · [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity). The hub has no universal installer. Host configuration, login, interactive choices, and removal differ by product.

## What you can make

A LitFamily product makes no slides or reports of its own. What it changes is what your agent shows while it works, and what you find when you come back. Every picture in the first part of this section is a product's own output, captured from a throwaway project: its installer, its hooks, its card or status line and its lit-adhd collector. The last part shows files made by the LitFamily extensions, which you add beside the product when you want them.

### What each product draws itself

Each host gives a product different room to draw in, so each product shows the work in its own way. Some keep a card under the prompt, some a status line or a second window. Where the host prints no hook text, the product hands its list to the model, which repeats it to you.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/claude-inbox.webp" width="400" alt="End-of-run list in Claude Code: start-work is waiting on you; waiting row 4, bump to 0.3.1, tag and publish; four parked steps npm version patch, git tag v0.3.1, npm publish --access public and git push origin main --tags; answers lit approve x, lit deny, lit skip-row and lit pause." /><br /><b>LitClaude</b> · the end-of-run list<br /><sub>A planned run parks a bump, a tag, a publish and a push instead of running them, and hands you one list with the answers that settle it.</sub></td><td width="50%" valign="top"><img src="assets/showcase/codex-hud.webp" width="400" alt="The LitCodex card in a terminal window titled litcodex hud: lit-loop with interview and plan ticked and work 2/5 current, task 2/5 with the next task Handle escaped quotes inside a quoted field, two helper lanes running, a Bash step, context 23%, 5h 31%, 1w 58%, branch main, and a pixel sunset." /><br /><b>LitCodex</b> · the card in a second window<br /><sub><code>litcodex hud</code> draws the plan's stage, the next task, two helper lanes and the context and usage gauges.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/hermes-goal-card.webp" width="400" alt="The LitHermes goal card after /lit-loop: PLAN, RUNS and REVIEW ticked, GATE current, proof 2/3 with the next criterion C003 still pending, the goal Keep commas inside quoted CSV fields, run R001 ticked, and gate CLOSED." /><br /><b>LitHermes</b> · a goal and its gate<br /><sub>Done waits until each criterion has a signed test run behind it. Two of three are proven here, so the gate stays closed.</sub></td><td width="50%" valign="top"><img src="assets/showcase/opencode-card-lanes.webp" width="400" alt="The LitOpenCode LIT card mid-run: stage track at work, task one of three with the next task named, three lanes, two running and one done, context 23%, 5h 31% and 1w 58% usage, and a sunset." /><br /><b>LitOpenCode</b> · the card under the prompt<br /><sub>The stage track, the task and the next one, three lanes with their state, and the context and usage gauges.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/grok-status-line.webp" width="400" alt="The LitGrok status card in a Grok Build session: the LIT pill and litwork on the top edge, the stage map with plan ticked and work 3/7 lit, the next task named, skills litwork and tests passing, two agents, context, model and branch on the bottom edge, and a half-sunk sun with stars." /><br /><b>LitGrok</b> · the status line<br /><sub>A framed card under the prompt: the task gauge with the next task, the tests that pass, two agents and the tool running now.</sub></td><td width="50%" valign="top"><img src="assets/showcase/muse-install.webp" width="400" alt="The LitMuse install question: Approvals [y/N] under a LIT 1/2 pill. Muse runs plugin hooks and agents only after you approve them; Yes approves these 21 (10 hooks, 11 agents) now, No prints the commands for later. Yes and No buttons, with No as the default." /><br /><b>LitMuse</b> · install, approve once<br /><sub>Muse runs plugin hooks and agents only after you approve them, so the installer asks once, with No as the default.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/gravity-adhd.webp" width="400" alt="lit adhd in an agy window: Since 08:07, 0 finished, 1 waiting on you; Do now: answer the question in greet-cli; Type: nothing, answer in greet-cli; why and what happens if not; Read 2/2 sessions." /><br /><b>LitGravity</b> · back after a break<br /><code>lit adhd</code><br /><sub>The one thing to do now, what to type and why: here, a question that waits in another conversation.</sub></td><td width="50%" valign="top"></td></tr>
</table>

### Keep track of it

When two workflows and three helpers run at once, the LIT card draws them as threads under the prompt. Type <code>lit adhd</code> after a scattered day and you get one brief: what you asked, what got done, what is paused and the next step. <code>go</code> then picks up the single open plan.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/card-threads.webp" width="400" alt="The LIT card with thread rows: lit-loop paused at GREEN 2/5, start-work running at 3/6 beneath it, and a fork into executor, librarian-researcher and lit-verifier lanes." /><br /><b>LIT card</b> · thread rows<br /><sub>Drawn by the card's own renderer: lit-loop paused at GREEN, start-work running under it, three lanes in parallel.</sub></td><td width="50%" valign="top"><img src="assets/showcase/adhd-brief.webp" width="400" alt="Terminal with the lit-adhd brief: a headline with four sessions and the next step, one card per active session with its last ask, finished work and commit, a roadmap with two commits and the clamp plan at 0/6, and a boxed recommended next step, with the rainbow REWIND card below." /><br /><b>lit-adhd</b> · the brief<br /><code>lit adhd</code></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/adhd-go.webp" width="400" alt="Terminal after typing go: start-work runs the open clamp plan, the tests pass, and the card shows start-work at review." /><br /><b>lit-adhd</b> · go resumes the plan<br /><code>go</code></td></tr>
</table>

### Learn from others

Point <code>lit hijack</code> at an article, a post, a PDF or a repository and name your own skill. It records where each source came from and what its licence allows, writes a spec in its own words, has it built in isolation, runs the old and new skill on the same held-out prompt, and ends with a port report.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/hijack-report.webp" width="400" alt="The port report: five mechanisms taken with their parity results (2/2 new runs against 0/2 old), six left with reasons, a provenance table marking the source ideas-only, and exposure, credit and review-by sections." /><br /><b>lit-hijack</b> · port report<br /><code>lit hijack https://x.com/… into .claude/skills/promo-brief</code></td><td width="50%" valign="top"><img src="assets/showcase/hijack-ab.webp" width="400" alt="Contact sheet of four promo briefs side by side, two from the old skill and two from the new one, with the new briefs carrying takeaway, real assets, timed scenes and reject-if sections." /><br /><b>lit-hijack</b> · old skill against new<br /><sub>The proof: two runs of the old skill beside two of the new one on the same prompt. The old briefs invent product features; the new ones ask instead.</sub></td></tr>
</table>

### Made with the extension pack

The pictures below are files, not screens, and the products do not make them. They come from the LitFamily extensions in their own repository, [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills). The skills moved there on 2026-11-10 so each product could stay small, and you install only the families you need. Each product keeps a short note under the old skill name: ask for a deck and it answers with the line that installs the extension beside your product. On Claude Code that is one plugin per family; every other agent copies one folder made for it, or lets `<product> extensions install <family>` do the copy. The extensions also work without any LitFamily product. [Add the extension pack](https://github.com/wjgoarxiv/wjgoarxiv-skills#quick-start) to make files like these.

| What | Where it comes from today |
|---|---|
| `lit-pptx` (decks) | The `decks` extension |
| `lit-docx` (Word documents) | The `documents` extension |
| `lit-diagram-drawer`, `lit-schematic` (P&IDs, apparatus figures, cutaways), `lit-scientific-visualization` | The `figures` extension |
| `frontend-ui-ux`, with `visual-qa` to check the built page | The `design` extension |
| `lit-typographic-motion`, `readme-studio` | The `video-covers` extension |

<table>
<tr><td width="25%" valign="top"><img src="assets/showcase/pid-column.webp" width="200" alt="P&amp;ID of a distillation column overhead section: column, shell-and-tube condenser, reflux drum, two reflux pumps, ISA instrument bubbles, a legend column on the right and a title block at the bottom." /><br /><b>lit-schematic</b> · P&amp;ID</td><td width="25%" valign="top"><img src="assets/showcase/deck-newsroom.webp" width="200" alt="Contact sheet of a ten-slide newsroom-style deck: black masthead bands, an orange data series, bar and line charts and big figures." /><br /><b>lit-pptx</b> · newsroom deck</td><td width="25%" valign="top"><img src="assets/showcase/docx-report.webp" width="200" alt="Three pages of a Korean operations report: a title page with three key figures and an approval box, then pages with ruled tables and numbered sections." /><br /><b>lit-docx</b> · Korean report</td><td width="25%" valign="top"><img src="assets/showcase/ui-dashboard.webp" width="200" alt="Coldline operations dashboard: four figure cards, a planned-versus-delivered bar chart with a now marker and an excursion list." /><br /><b>frontend-ui-ux</b> · dashboard</td></tr>
</table>

## See it work

<!-- demo-gif -->
<p align="center"><img src="assets/showcase/codex-activation.webp" width="548" alt="A Codex terminal window. After the prompt lit loop make the CSV parser keep commas inside quoted fields come the LIT mark, the line LIT IGNITED · lit-loop, the question Set goal for this lit-loop: /goal npm test exits 0 and this is done (yes / no) with what each answer does, and then the LIT card: interview and plan ticked, work 2/5 current, and the plan's rows, one ticked, one in progress and one waiting." /></p>

This is LitCodex in a Codex CLI session. A request that begins with `lit` is answered with the LIT mark and the name of the workflow that took it, so you can tell at a glance which mode is running. In a project with a test command it also offers a goal you accept with one word, and the card under it lists the plan's own rows. The other products greet you in their own host's way, and each product README shows its own screens.

## Quick start

Start in an empty project after completing the product's activation checks. Try a small task that needs no external data or dependency installation:

```text
lit Build a to-do list in a single HTML file without external dependencies.
Implement add, complete, and delete. Check the behavior and leave the next step.
```

In **Grok Build**, use its explicit skill route instead:

```text
/litwork Build a to-do list in a single HTML file without external dependencies.
Implement add, complete, and delete. Check the behavior and leave the next step.
```

Open the result yourself and try adding, completing, and deleting an item. Ask the agent what it actually checked and what remains unchecked. If a browser is unavailable, a generated file alone does not prove that the interface works. A logo or activation message tells you the workflow has started; whether the task is finished is something you still check.

## Key features

A spark has been placed in your hands. Give it a project to live in.

A bug you want fixed. A screen you want built. A project you want to finish.

Starting takes a line. After a long conversation or a session change, carrying on takes more: finding what you decided, what you checked, and what is still left to do.

**LIT gives that work a place to stay.** Goals, plans, checked results, and next steps remain with the project so the next session has something to pick up. Choose the product for the harness you already use; the seven products are independent.

### A shared workflow

```text
Plan → Build → Verify → Hand off
```

| Step | Leave something useful |
|---|---|
| **Plan** | The result you want, its constraints, and how to tell it works |
| **Build** | The smallest useful change in the current project |
| **Verify** | Checks that ran, their results, and anything still unverified |
| **Hand off** | Decisions, relevant file paths, and the next action |

Before ending the session, ask it to save that handoff. In the next session, point the agent to the saved record and ask it to read it before continuing. Record paths and resume tools are specific to each product; follow its guide.

**Keep the work lit** means leaving work that can be continued. It does not mean that a closed session keeps running, or that a new session automatically knows everything.

### Long runs, hints and the sunset card

**A long run finishes while you are away.** Approve a plan, go to lunch, and the run should not sit at row two waiting to ask about a push. In most products `start-work` now carries an approved plan to the end by itself. A step it may not take alone, such as a push or a publish, is parked and the run goes on with the rest. When it ends you get one list of what waits for you: `lit approve` runs the parked steps, `lit deny` drops them, and each product's README lists the other answers. Two hosts differ. Antigravity CLI gives a hook no way to stop a shell command, so LitGravity tells the model to park and cannot force it; Hermes Agent has no turn-end hook that can continue a turn, so an open run goes on at your next message.

**A prompt without `lit` can still get a hint.** It starts no workflow, but when a request clearly asks for something a skill does, such as plotting a CSV, the model is told which skill may fit, next to "none", and decides for itself. Nothing loads on its own, and a hint rule ships only after it passed an accuracy test on held-out prompts. This is in most products. Grok Build cannot add text to a prompt from a hook, so LitGrok leaves the choice to its project rule.

**An agent can read the install steps itself.** Every installer takes `install --agent`, which prints the install guide written for coding agents and changes nothing. That is the text to hand over when you [let a coding agent install it](#let-a-coding-agent-install-it). LitHermes also keeps the same prompt in its install guide.

**The card can wear a sunset.** Each product draws its status card in a sunset look where the terminal can show it: on a dark, truecolor terminal, a low sun sits in the space the words leave free. Anywhere else the card stays plain. How much it moves depends on the host. Antigravity CLI repaints only on events, so its sunset holds still between them, LitHermes draws a still one, and in Codex CLI the footer sunset stays off until you turn it on.

## Commands and hooks

Choose the one product that matches your host. Append `lit` to a prompt where that host supports the bare route; Grok Build uses `/litwork`. Ask for `handoff` to carry the checked result into another session. Use `lit-plan` before work, `/start-work` only for an approved plan, and `/review-work` to inspect the result. `litresearch` is available only in products that document it.

| You need | Start here |
| --- | --- |
| Begin the work loop | `lit` (or the host's documented explicit route) |
| Carry the next step | `handoff` / `/lit-handoff` |
| Plan, execute, review | `lit-plan` → `/start-work` → `/review-work` |
| Source-backed research | `litresearch` where the selected product ships it |

For Antigravity CLI, execute an approved plan with `lit start plans/<slug>.md`.

## Troubleshooting

Keep your existing configuration and read the selected product's migration guide before replacing an installation. If an ownership check refuses a destination, retain the error and existing files; do not delete state to force a retry.

Use only the diagnostic and removal commands that product documents. **There is no family-wide `doctor` or uninstall command.** LitGrok, for example, has its own `litgrok doctor` and `litgrok uninstall`, while LitOpenCode removal follows its manual guide. Check what happens to customized files before removing anything.

For a problem, follow [Support](SUPPORT.md): include the product and host version, redacted command, expected behavior, and observed output. Installation, skill discovery, and task completion are separate observations. Publishing, destructive actions, and changes to access still require your project's authorization.

## Official packages

These seven packages are the official LitFamily builds. Each one is published to npm under the `@litfamily` scope from its own public repository, with npm provenance that links the package to the GitHub Actions run that built it.

| Product | Host | npm | Source |
| --- | --- | --- | --- |
| LitClaude | Claude Code | `@litfamily/litclaude` | [wjgoarxiv/litclaude](https://github.com/wjgoarxiv/litclaude) |
| LitCodex | Codex CLI | `@litfamily/litcodex` | [wjgoarxiv/litcodex](https://github.com/wjgoarxiv/litcodex) |
| LitOpenCode | OpenCode | `@litfamily/litopencode` | [wjgoarxiv/litopencode](https://github.com/wjgoarxiv/litopencode) |
| LitHermes | Hermes Agent | `@litfamily/lithermes` | [wjgoarxiv/lithermes](https://github.com/wjgoarxiv/lithermes) |
| LitGrok | Grok Build | `@litfamily/litgrok` | [wjgoarxiv/litgrok](https://github.com/wjgoarxiv/litgrok) |
| LitMuse | Muse Code | `@litfamily/litmuse` | [wjgoarxiv/litmuse](https://github.com/wjgoarxiv/litmuse) |
| LitGravity | Antigravity CLI | `@litfamily/litgravity` | [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity) |

To check that a copy is the official build, ask npm for its provenance. An official package prints the SLSA provenance type:

```sh
npm view @litfamily/litclaude dist.attestations.provenance.predicateType
# https://slsa.dev/provenance/v1
```

The older unscoped names (`litclaude-ai`, `lithermes-ai`, `litcodex-ai`, `litopencode`, `litgrok-ai`) were retired on 2026-09-16. A package published under one of those names today is not ours. To cite LitFamily, use the repository's [CITATION.cff](CITATION.cff) ("Cite this repository" on GitHub). The method the products share is written up in a technical report: Go, W. (2026). *LitFamily Method: plan, prove, hand off. One workflow ported to seven coding-agent harnesses*. Zenodo. [doi:10.5281/zenodo.24052172](https://doi.org/10.5281/zenodo.24052172).

## Wall of fame

LitFamily grows when people pass it on. In LitClaude, `lit invite @<github-id>` records who told you about it and unlocks a special card look on your machine. Nothing is sent anywhere. To be listed here, post "invited by @<github-id>" in the pinned "Who invited you?" thread in this repository's Discussions. Inviters are added by hand.

No one is listed yet.

## Links

### Documentation

Choose a task before choosing a skill. The [complete skill catalog](docs/skills.md) lets you explore planning, execution, review, research, visualization, English and Korean prose editing, Word and PowerPoint files, diagrams, short films and READMEs, with the requirements for each host. Each product ships a small core that runs the work itself: the `lit` activation, `lit-loop`, `lit-plan`, `start-work`, `review-work`, `litgoal`, `lit-handoff`, `lit-humanizer` and the like. `lit-adhd` (or `lit-rewind`) is part of it and reads your recent sessions to tell you where each one stands and what to do next, and so is `lit-hijack`, which brings a technique you read about into one of your own skills. The skills that make files (decks, documents, figures, interfaces, films and README covers, plus spreadsheets for Claude Code) live in the separate extension pack [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills). Each product keeps a short pointer under the old name, such as `lit-pptx` or `lit-schematic`, that gives you the line to install the extension beside it. A matching skill name does not make it portable between hosts.

The seven product READMEs above explain the actual installation paths, entry points, permissions, optional tools, and limitations. This hub helps you find them; it does not add a shared runtime.

### Skills and native marketplaces

The [complete skill catalog](docs/skills.md) records every native entry and supporting skill document, with host-specific compatibility. Install the matching product for its full native workflow. The root `skills/` directory provides independently verified direct exports and currently contains the complete Grok Build `lit-humanizer` skill tree, checked for file hashes and reference closure. Other host variants remain traceable in the catalog by product, source path and commit.

[Claude marketplace and Codex pointer](docs/marketplaces.md) · [Brand artwork and licenses](assets/brand/README.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Privacy](PRIVACY.md) · [Trademark](TRADEMARK.md) · [License](LICENSE)

### LITFAMILY

<details>
<summary>Additional workflows and editorial visuals</summary>

## How the family fits together

The hub helps you find a product; it does not run your work. Choose one host/product pair. Its plans, working files, checks, and handoffs belong to that project, with record paths defined by that product.

```mermaid
flowchart TB
    Hub["LitFamily hub: guides and catalog"] -. "discovery only" .-> User["Choose one host/product pair"]
    User --> C["Claude Code + LitClaude"]
    User --> H["Hermes Agent + LitHermes"]
    User --> X["Codex CLI + LitCodex"]
    User --> O["OpenCode + LitOpenCode"]
    User --> G["Grok Build + LitGrok"]
    User --> M["Muse Code + LitMuse"]
    User --> A["Antigravity CLI (agy) + LitGravity"]
    C --> CP["Its project: plan, work, checks, handoff"]
    H --> HP["Its project: plan, work, checks, handoff"]
    X --> XP["Its project: plan, work, checks, handoff"]
    O --> OP["Its project: plan, work, checks, handoff"]
    G --> GP["Its project: plan, work, checks, handoff"]
    M --> MP["Its project: plan, work, checks, handoff"]
    A --> AP["Its project: plan, work, checks, handoff"]
```

These are seven independent alternatives to install. Products do not share a runtime or depend on one another. The diagram summarizes the workflow; commands, permissions, and record formats remain specific to each host.

### Product covers

Each product's cover is a status card in the sunset look, caught in the middle of a run, with that product's name lit in the bottom row. The card is drawn after the one the product shows while it works, so the cover already tells you what your session will look like. Pick the one for the agent you use.

<table>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litclaude"><img src="assets/brand/exports/claude-cover.webp" width="400" alt="LitClaude cover: its LIT status card in the sunset look, a start-work run at task 3/7, one lane running and two waiting, the word LITFAMILY over a setting sun, and CLAUDE lit in the bottom row of product names." /></a><br /><strong>LitClaude</strong> · Claude Code<br /><sub>a start-work run at task 3/7, one lane running and two waiting</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litcodex"><img src="assets/brand/exports/codex-cover.webp" width="400" alt="LitCodex cover: its LIT status card in the sunset look, start-work at work 2/5 in litcodex hud, with three lanes, the word LITFAMILY over a setting sun, and CODEX lit in the bottom row of product names." /></a><br /><strong>LitCodex</strong> · Codex CLI<br /><sub>start-work at work 2/5 in <code>litcodex hud</code>, with three lanes</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/lithermes"><img src="assets/brand/exports/hermes-cover.webp" width="400" alt="LitHermes cover: its LIT status card in the sunset look, a lit-loop goal at proof 2/3, with the gate closed, the word LITFAMILY over a setting sun, and HERMES lit in the bottom row of product names." /></a><br /><strong>LitHermes</strong> · Hermes Agent<br /><sub>a lit-loop goal at proof 2/3, with the gate closed</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litopencode"><img src="assets/brand/exports/opencode-cover.webp" width="400" alt="LitOpenCode cover: its LIT status card in the sunset look, lit-loop at criterion 2/5, with the criteria listed, the word LITFAMILY over a setting sun, and OPENCODE lit in the bottom row of product names." /></a><br /><strong>LitOpenCode</strong> · OpenCode<br /><sub>lit-loop at criterion 2/5, with the criteria listed</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgrok"><img src="assets/brand/exports/grok-cover.webp" width="400" alt="LitGrok cover: its LIT status card in the sunset look, litwork at work 3/7, with two agents and 12 tests passing, the word LITFAMILY over a setting sun, and GROK lit in the bottom row of product names." /></a><br /><strong>LitGrok</strong> · Grok Build<br /><sub>litwork at work 3/7, with two agents and 12 tests passing</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litmuse"><img src="assets/brand/exports/muse-cover.webp" width="400" alt="LitMuse cover: its LIT status card in the sunset look, start-work at task 1/3 in litmuse status --card, with two lanes, the word LITFAMILY over a setting sun, and MUSE lit in the bottom row of product names." /></a><br /><strong>LitMuse</strong> · Muse Code<br /><sub>start-work at task 1/3 in <code>litmuse status --card</code>, with two lanes</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgravity"><img src="assets/brand/exports/gravity-cover.webp" width="400" alt="LitGravity cover: its LIT status card in the sunset look, start-work at plan 1/3, with the last tools it used, the word LITFAMILY over a setting sun, and GRAVITY lit in the bottom row of product names." /></a><br /><strong>LitGravity</strong> · Antigravity CLI<br /><sub>start-work at plan 1/3, with the last tools it used</sub></td><td width="50%" valign="top"></td></tr>
</table>

## Practical routes

Use these routes only through the product and host you selected. `lit` starts the work loop where the host supports the bare route; `handoff` records the checked result and next step; `lit-plan` lays out an approved path; `/start-work` executes that approved plan; `/review-work` inspects the result; and `litresearch` is available only when the selected product documents it. Grok Build documents `/litwork` as its explicit entry. Each route has a product-specific host limit: this hub only explains the choices and does not execute them, install a runtime, or make unsupported routes available.

## See the mark

The ASCII LIT mark below is plain text, so you can copy it into a terminal or a file. The [brand gallery](assets/brand/gallery.html) collects the covers, icons and social cards.

<p align="center"><img src="assets/brand/readme/ascii-readme.svg" width="300" alt="LIT ASCII B mark" /></p>

<details>
<summary>Copy ASCII logo</summary>

```text
          ▄▖  ▄█▄
▗▄▄▖    ▄██▌  ▜█▛
▐██▌  ▄████████████▜▛
▐██▌ ▐█▀▀▀▀▀▀▀▀▀▀▀▀▘
▐██▌   ▄█▌█████████▌
▐██▌ ▄██▛▘  ▗▄▄  ▗
▐██▌▐█▛▘    ▐██  ▝▀
▐██▌▝       ▐██
▐██████▘    ▐██
▝▀▀▀▀▀      ▝▀▀
```

</details>

<p align="center">
<a href="docs/skills.md"><img src="assets/brand/readme/lucide-book-open.svg" width="16" alt="" /> Docs</a> &nbsp; <a href="LICENSE"><img src="assets/brand/readme/lucide-shield-check.svg" width="16" alt="" /> MIT</a>
</p>


</details>
