# LitFamily reference

The [README](../README.md) covers choosing a product and the first request. This page holds the rest. For one product's settings and limits, open that product's own page. In Korean: [한국어](reference_ko-KR.md).

- [Installing](#installing)
- [The words in each product](#the-words-in-each-product)
- [The full workflow](#the-full-workflow)
- [A first task to try](#a-first-task-to-try)
- [Long runs](#long-runs)
- [Hints, install guides and the sunset card](#hints-install-guides-and-the-sunset-card)
- [Screens](#screens)
- [Made with the extension pack](#made-with-the-extension-pack)
- [How the family fits together](#how-the-family-fits-together)
- [Skills and marketplaces](#skills-and-marketplaces)
- [Product covers](#product-covers)
- [Official packages](#official-packages)
- [Troubleshooting](#troubleshooting)
- [Wall of fame](#wall-of-fame)

## Installing

Each product is its own npm package with its own installer. The hub has no universal installer, and no product needs another one. What the installer writes, what it asks and how it signs in differ by product, and each product page explains its own.

| Product | Node.js | After the install |
| --- | --- | --- |
| LitClaude | Node.js with npm | Quit Claude Code, start it again, then begin a request with `lit` |
| LitHermes | 18 or later | Restart the Hermes CLI and any running gateway, then begin with `lit` |
| LitCodex | 22 or later | Restart Codex and approve the LitCodex hooks when it asks; until then a `lit` prompt does nothing |
| LitOpenCode | 18 or later, with OpenCode 1.18.29 or later or OpenCode 2 | Restart OpenCode, press **Tab**, pick `lit-loop`, then describe the task |
| LitGrok | 18 or later | Open Grok Build from the project's Git root and trust the hooks in `/hooks-trust`. The files are in the project's `.grok/` folder; `--user` installs for every project |
| LitMuse | 20 or later | Approve its hooks and agents if you said no during the install, then run its `doctor` |
| LitGravity | 20 or later | Run its `doctor`, then begin with `lit` in your project |
| LitPi | 22.19 or later, with git and bash | Quit pi or oh-my-pi, start it again, type `lit doctor`, then begin with `lit` |

The same verbs work in every product. Put the product's name in this line:

```sh
npx @litfamily/litclaude install --dry-run   # show what would change
npx @litfamily/litclaude doctor              # check the install
npx @litfamily/litclaude uninstall           # take it out again
```

There is no family-wide `doctor` or uninstall command. Before you remove a product, read on its page what happens to files you changed yourself.

Claude Code users can also install LitClaude from this hub's plugin marketplace, inside Claude Code:

```text
/plugin marketplace add wjgoarxiv/litfamily
/plugin install litclaude@litfamily
```

Choose one of the two routes for LitClaude and stay with it, so the same plugin is never switched on twice. The marketplace gives you the plugin itself; the optional status line and host settings come from the npm installer. [More about the marketplace](marketplaces.md).

## The words in each product

Put `lit` at the start of the request; that works in all eight. Every product except LitGrok and LitPi also takes it at the end.

| Product | Start a task | Plan, then run the plan | Stop for now | Come back |
| --- | --- | --- | --- | --- |
| LitClaude | `lit <task>` | `lit plan <task>`, then `yes` | `handoff` | `lit now`, `lit now detail` |
| LitCodex | `lit <task>` | `lit plan <task>`, then `yes` | `handoff` | `lit now`, `lit now detail` |
| LitOpenCode | `lit <task>` | `lit plan <task>`, then `/start-work` | `handoff` | `lit now`, `lit now detail` |
| LitHermes | `lit <task>` or `/lit <task>` | `lit plan <task>`, then `yes` | `/lit-handoff` | `lit now`, `lit now detail` |
| LitGrok | `lit <task>` or `/litwork <task>` | `lit plan <task>`, then `yes` | `handoff` or `/lit-handoff` | `lit now`, `lit now detail` |
| LitMuse | `lit <task>` | `lit plan <task>`, then `yes` | `lit handoff` | `lit now`, `lit now detail` |
| LitGravity | `lit <task>` | `lit plan <task>`, then `yes` or `lit start plans/<slug>.md` | `lit handoff` | `lit now`, `lit now detail` |
| LitPi | `lit <task>` | `lit plan <task>`, then `yes` or `lit start work` | `lit handoff` | `lit now`, `lit now detail` |

In the next session, point the agent to the saved handoff and ask it to read it before it continues. Where the file goes depends on the product. A closed session does not keep running, and a new one does not know everything by itself; the file is what carries the work over.

## The full workflow

For a bigger job, go one step at a time. Each step leaves something the next one reads, and you can skip any step you do not need.

```text
Plan → Build → Verify → Hand off
```

| Step | Leave something useful |
| --- | --- |
| **Plan** | The result you want, its constraints, and how to tell it works |
| **Build** | The smallest useful change in the current project |
| **Verify** | Checks that ran, their results, and anything still unverified |
| **Hand off** | Decisions, relevant file paths, and the next action |

In LitClaude the steps are typed like this. Each product's page shows its own spelling.

| Step | In LitClaude | What happens |
| --- | --- | --- |
| 1. Explore | `/litclaude:lit-brainstorm <question>` | Many options, scored, cut to a short list |
| 2. Clarify | `/litclaude:deep-interview <idea>` | The agent asks questions until the goal is clear |
| 3. Plan | `lit-crucible <approach>` or `lit plan <task>` | Crucible attacks the approach first, then plans; lit-plan writes the steps and waits for your yes |
| 4. Build | `yes` to the plan, or `lit loop <task>` | The agent works through it with tests and checks |
| 5. Review | `/litclaude:review-work` | A review from five angles, problems first |
| 6. Hand off | `handoff` | Decisions and the next step, saved to a file |

For a question that needs sources, every product ships `litresearch`.

## A first task to try

An empty folder and a small task that needs no external data or installs make a good first run:

```text
lit Build a to-do list in a single HTML file without external dependencies.
Implement add, complete, and delete. Check the behavior and leave the next step.
```

Open the result yourself and try adding, completing and deleting an item. Ask the agent what it checked and what remains unchecked. If it had no browser, a generated file alone does not prove that the page works. The LIT mark tells you the workflow has started; whether the task is finished is something you still check.

## Long runs

Approve a plan, go to lunch, and the run should not sit at row two waiting to ask about a push. In all eight products a plan you approve runs to the end without asking you anything. Before the first step the product saves a copy of your project files. The agent then does the local steps itself and leaves alone a short list of things that cannot be undone or leave your machine, such as a push, a publish, a tag or a version bump. One report at the end lists the rows done, the rows blocked and why, the skipped steps, and how to put the files back.

Secret files are left out of the copy, and so are very large files. In a project over 500 MB or 50,000 files the largest folders are left out too; the run names them at the start and in the report, because changes in there cannot be undone. A project without Git cannot be copied and gets the asking run instead.

If you would rather decide, switch to the asking run with the product's `config autonomy ask` (`litopencode autonomy ask` in LitOpenCode, `hermes lithermes config autonomy ask` in LitHermes). Those steps are then parked in a list: `lit approve` runs the local ones, `lit approve x` the ones that leave your machine, and `lit deny` drops them. Each product page lists the other answers.

Three of them differ:

- **Antigravity CLI** gives a hook no way to stop a shell command. LitGravity tells the model which steps to leave alone and cannot force it.
- **Hermes Agent** can keep a turn going only after a code edit. A run that is still open when a turn ends goes on at your next message.
- **LitPi** keeps a waiting list in every run, so it has no `config autonomy` setting. A push, a release, a tag, a new version number or a commit the plan did not announce goes on that list, and the other rows go on. `lit approve x` runs what waits and `lit deny` drops it. LitPi also copies projects without Git, with [limits of its own](https://github.com/wjgoarxiv/litpi/blob/main/docs/reference.md#when-a-run-goes-wrong), and `lit undo` puts the files back.

The guards read commands as text. They are a careful helper and not a sandbox.

## Hints, install guides and the sunset card

**A prompt without `lit` can still get a hint.** It starts no workflow. When a request clearly asks for something a skill does, such as plotting a CSV, the model is told which skill may fit, next to "none", and decides for itself. Nothing loads on its own. One question is answered without `lit`: when the whole message only asks where things stand, such as "What should I do now?", you get the `lit now` answer. Grok Build cannot add text to a prompt from a hook, so LitGrok leaves the choice to its project rule.

**An agent can read the install steps itself.** Every installer takes `install --agent`, which prints the install guide written for coding agents and changes nothing. The README's [install prompt](../README.md#pick-yours) points an agent to the same steps.

**The card can wear a sunset.** On a dark terminal with enough colours, a low sun sits in the space the words leave free. Anywhere else the card stays plain. How much it moves depends on the host. Antigravity CLI repaints only on events, so its sunset holds still between them, LitHermes draws a still one, and in Codex CLI the footer sunset stays off until you turn it on.

## Screens

Every picture up to the extension pack is a product's own output from a throwaway project: its installer, its hooks, its card or status line, and its `lit adhd` answers.

### What each product draws itself

Each host gives a product different room to draw in. Some products keep a card above or under the prompt, some a status line or a second window. Where the host prints no hook text, the product hands its list to the model, which repeats it to you.

<table>
<tr><td width="50%" valign="top"><img src="../assets/showcase/claude-inbox.webp" width="400" alt="End-of-run list in Claude Code: start-work is waiting on you; waiting row 4, bump to 0.3.1, tag and publish; four parked steps npm version patch, git tag v0.3.1, npm publish --access public and git push origin main --tags; answers lit approve x, lit deny, lit skip-row and lit pause." /><br /><b>LitClaude</b> · the list of the asking run<br /><sub>With <code>config autonomy ask</code>, a planned run parks a bump, a tag, a publish and a push and hands you one list with the answers that settle it. The run that asks nothing ends with the <a href="../README.md#what-you-see">report in the README</a>.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/codex-hud.webp" width="400" alt="The LitCodex card in a terminal window titled litcodex hud: lit-loop with interview and plan ticked and work 2/5 current, task 2/5 with the next task Handle escaped quotes inside a quoted field, two helper lanes running, a Bash step, context 23%, 5h 31%, 1w 58%, branch main, and a pixel sunset." /><br /><b>LitCodex</b> · the card in a second window<br /><sub><code>litcodex hud</code> draws the plan's stage, the next task, two helper lanes and the context and usage gauges.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../assets/showcase/hermes-goal-card.webp" width="400" alt="The LitHermes goal card after /lit-loop: PLAN, RUNS and REVIEW ticked, GATE current, proof 2/3 with the next criterion C003 still pending, the goal Keep commas inside quoted CSV fields, run R001 ticked, and gate CLOSED." /><br /><b>LitHermes</b> · a goal and its gate<br /><sub>Done waits until each criterion has a signed test run behind it. Two of three are proven here, so the gate stays closed.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/opencode-card-lanes.webp" width="400" alt="The LitOpenCode LIT card mid-run: stage track at work, task one of three with the next task named, three lanes, two running and one done, context 23%, 5h 31% and 1w 58% usage, and a sunset." /><br /><b>LitOpenCode</b> · the card under the prompt<br /><sub>The stage track, the task and the next one, three lanes with their state, and the context and usage gauges.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../assets/showcase/grok-status-line.webp" width="400" alt="The LitGrok status card in a Grok Build session: the LIT pill and litwork on the top edge, the stage map with plan ticked and work 3/7 lit, the next task named, skills litwork and tests passing, two agents, context, model and branch on the bottom edge, and a half-sunk sun with stars." /><br /><b>LitGrok</b> · the status line<br /><sub>A framed card under the prompt: the task gauge with the next task, the tests that pass, two agents and the tool running now.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/muse-install.webp" width="400" alt="The LitMuse install question: Approvals [y/N] under a LIT 1/2 pill. Muse runs plugin hooks and agents only after you approve them; Yes approves these 21 (10 hooks, 11 agents) now, No prints the commands for later. Yes and No buttons, with No as the default." /><br /><b>LitMuse</b> · install, approve once<br /><sub>Muse runs plugin hooks and agents only after you approve them, so the installer asks once, with No as the default.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../assets/showcase/gravity-adhd.webp" width="400" alt="lit adhd in an agy window: Since 08:07, 0 finished, 1 waiting on you; Do now: answer the question in greet-cli; Type: nothing, answer in greet-cli; why and what happens if not; Read 2/2 sessions." /><br /><b>LitGravity</b> · back after a break<br /><code>lit adhd</code><br /><sub>The one thing to do now, what to type and why: here, a question that waits in another conversation.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/pi-card.webp" width="400" alt="Three LitPi cards of the same plan. WORK: task 1/3, row 2 is next and the agent is thinking. YOUR TURN: one step waits, with lit approve x and lit deny. DONE: all 3 rows are done, and lit review looks it over." /><br /><b>LitPi</b> · the card above the input<br /><sub>The same plan at work, waiting for your answer, and done. The frame turns amber when something waits for you.</sub></td></tr>
</table>

### The moment it starts

<p align="center"><img src="../assets/showcase/codex-activation.webp" width="548" alt="A Codex terminal window. After the prompt lit loop make the CSV parser keep commas inside quoted fields come the LIT mark, the line LIT IGNITED · lit-loop, the question Set goal for this lit-loop: /goal npm test exits 0 and this is done (yes / no) with what each answer does, and then the LIT card: interview and plan ticked, work 2/5 current, and the plan's rows, one ticked, one in progress and one waiting." /></p>

This is LitCodex in a Codex CLI session. A request that begins with `lit` is answered with the LIT mark and the name of the workflow that took it, so you can tell at a glance which mode is running. In a project with a test command it also offers a goal you accept with one word, and the card under it lists the plan's own rows. The other products greet you in their own host's way.

### Keep track of it

When two workflows and three helpers run at once, the LIT card draws them as threads. After a scattered day, type `lit now` in a new session: it reads your recent sessions and names the one thing to do now, what to type and why. `lit now detail` opens the board of all of them, and `go` picks up the next step. In a session that already has work, `lit now` tells you where that work stands. `lit adhd` is the same command. LitPi stays in the folder you opened: it reads the open plans there, the steps that wait and the handoff note.

<table>
<tr><td colspan="2" valign="top"><img src="../assets/showcase/card-threads.webp" width="820" alt="The LIT card with thread rows: lit-loop running, start-work under it at GREEN 2/5 and marked blocked, and a fork into three running lanes, executor 3/6, librarian-researcher 1/4 and lit-verifier 1/3. Below are the skills start-work and lit-loop, context 23%, 5h 31%, 1w 58% and branch main, with a pixel sunset on the right." /><br /><b>LIT card</b> · thread rows<br /><sub>LitClaude. start-work sits under lit-loop, and three lanes work in parallel.</sub></td></tr>
<tr><td colspan="2" valign="top"><img src="../assets/showcase/adhd-verdict-en.webp" width="820" alt="lit adhd in LitClaude: since 09:10, 1 finished and 1 waiting on you; do now, approve or cancel the parked step of release-v2 in payments-api; type lit approve; why, and what happens if not; read 2/2 sessions." /><br /><b>lit-adhd</b> · the one thing to do now<br /><code>lit now</code>, the same as <code>lit adhd</code></td></tr>
</table>

### Learn from others

Point <code>lit hijack</code> at an article, a post, a PDF or a repository and name your own skill. It records where each source came from and what its licence allows, writes a spec in its own words, has it built in isolation, runs the old and new skill on the same held-out prompt, and ends with a port report.

<table>
<tr><td width="50%" valign="top"><img src="../assets/showcase/hijack-report.webp" width="400" alt="The port report: five mechanisms taken with their parity results (2/2 new runs against 0/2 old), six left with reasons, a provenance table marking the source ideas-only, and exposure, credit and review-by sections." /><br /><b>lit-hijack</b> · port report<br /><code>lit hijack https://x.com/… into .claude/skills/promo-brief</code></td><td width="50%" valign="top"><img src="../assets/showcase/hijack-ab.webp" width="400" alt="Contact sheet of four promo briefs side by side, two from the old skill and two from the new one, with the new briefs carrying takeaway, real assets, timed scenes and reject-if sections." /><br /><b>lit-hijack</b> · old skill against new<br /><sub>The proof: two runs of the old skill beside two of the new one on the same prompt. The old briefs invent product features; the new ones ask instead.</sub></td></tr>
</table>

## Made with the extension pack

The pictures below are files, and the products do not make them. They come from the LitFamily extensions in their own repository, [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills). The skills moved there on 2026-11-10 so each product could stay small, and you add only what you use.

Each product keeps a short note under the old skill name; LitPi has one note for all of them. Ask for a deck, and the agent says what the extension adds and asks one y/N question. On your yes it installs the extension and makes the deck; on a no it installs nothing. In a terminal, `<product> extensions install <name>` shows its plan and asks the same question. On Claude Code an extension family is a plugin; the other agents get a copy made for them. The extensions also work without any LitFamily product. [How to install them by hand](https://github.com/wjgoarxiv/wjgoarxiv-skills#quick-start).

| Extension family | What it makes | Skills |
| --- | --- | --- |
| `decks` | PowerPoint decks | `lit-pptx` |
| `documents` | Word documents | `lit-docx` |
| `sheets` | Excel workbooks | `lit-xlsx` |
| `figures` | Diagrams, P&IDs, apparatus figures and cutaways, data plots | `lit-diagram-drawer`, `lit-schematic`, `lit-scientific-visualization` |
| `design` | Web pages, and a visual check of the built page | `frontend-ui-ux`, `visual-qa` |
| `video-covers` | Short films and README covers | `lit-typographic-motion`, `readme-studio` |

<table>
<tr><td width="25%" valign="top"><img src="../assets/showcase/pid-column.webp" width="200" alt="P&amp;ID of a distillation column overhead section: column, shell-and-tube condenser, reflux drum, two reflux pumps, ISA instrument bubbles, a legend column on the right and a title block at the bottom." /><br /><b>lit-schematic</b> · P&amp;ID</td><td width="25%" valign="top"><img src="../assets/showcase/deck-newsroom.webp" width="200" alt="Contact sheet of a ten-slide newsroom-style deck: black masthead bands, an orange data series, bar and line charts and big figures." /><br /><b>lit-pptx</b> · newsroom deck</td><td width="25%" valign="top"><img src="../assets/showcase/docx-report.webp" width="200" alt="Three pages of a Korean operations report: a title page with three key figures and an approval box, then pages with ruled tables and numbered sections." /><br /><b>lit-docx</b> · Korean report</td><td width="25%" valign="top"><img src="../assets/showcase/ui-dashboard.webp" width="200" alt="Coldline operations dashboard: four figure cards, a planned-versus-delivered bar chart with a now marker and an excursion list." /><br /><b>frontend-ui-ux</b> · dashboard</td></tr>
</table>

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
    User --> P["pi or oh-my-pi + LitPi"]
    C --> CP["Its project: plan, work, checks, handoff"]
    H --> HP["Its project: plan, work, checks, handoff"]
    X --> XP["Its project: plan, work, checks, handoff"]
    O --> OP["Its project: plan, work, checks, handoff"]
    G --> GP["Its project: plan, work, checks, handoff"]
    M --> MP["Its project: plan, work, checks, handoff"]
    A --> AP["Its project: plan, work, checks, handoff"]
    P --> PP["Its project: plan, work, checks, handoff"]
```

These are eight independent alternatives to install. Products do not share a runtime or depend on one another. The diagram summarizes the workflow; commands, permissions, and record formats remain specific to each host.

## Skills and marketplaces

Choose a task before choosing a skill. The [skill catalog](skills.md) lists every native entry and supporting skill document, with the host each one needs.

Each product ships a small core that runs the work itself: the `lit` activation, `lit-loop`, `lit-plan`, `start-work`, `review-work`, `litgoal`, `lit-handoff`, `lit-humanizer` for English and Korean prose, and the like. `lit-adhd` (or `lit-rewind`) is part of it, and so is `lit-hijack`. In LitPi the names begin with `litpi-`, such as `litpi-plan` and `litpi-review`. The skills that make files live in the [extension pack](#made-with-the-extension-pack).

A matching skill name does not make a skill portable between hosts, so install the product made for yours. The root `skills/` directory holds independently verified direct exports. It currently contains the complete Grok Build `lit-humanizer` skill tree, checked for file hashes and reference closure. Other host variants can be traced in the catalog by product, source path and commit.

[Claude marketplace and Codex pointer](marketplaces.md) · [Release status](release-status.md) · [Brand artwork and licenses](../assets/brand/README.md)

## Product covers

Each product's cover is a status card in the sunset look, caught in the middle of a run, with that product's name lit in the bottom row. The card is drawn after the one the product shows while it works, so the cover already tells you what your session will look like. Pick the one for the agent you use.

<table>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litclaude"><img src="../assets/brand/exports/claude-cover.webp" width="400" alt="LitClaude cover: its LIT status card in the sunset look, a start-work run at task 3/7, one lane running and two waiting, the word LITFAMILY over a setting sun, and CLAUDE lit in the bottom row of product names." /></a><br /><strong>LitClaude</strong> · Claude Code<br /><sub>a start-work run at task 3/7, one lane running and two waiting</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litcodex"><img src="../assets/brand/exports/codex-cover.webp" width="400" alt="LitCodex cover: its LIT status card in the sunset look, start-work at work 2/5 in litcodex hud, with three lanes, the word LITFAMILY over a setting sun, and CODEX lit in the bottom row of product names." /></a><br /><strong>LitCodex</strong> · Codex CLI<br /><sub>start-work at work 2/5 in <code>litcodex hud</code>, with three lanes</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/lithermes"><img src="../assets/brand/exports/hermes-cover.webp" width="400" alt="LitHermes cover: its LIT status card in the sunset look, a lit-loop goal at proof 2/3, with the gate closed, the word LITFAMILY over a setting sun, and HERMES lit in the bottom row of product names." /></a><br /><strong>LitHermes</strong> · Hermes Agent<br /><sub>a lit-loop goal at proof 2/3, with the gate closed</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litopencode"><img src="../assets/brand/exports/opencode-cover.webp" width="400" alt="LitOpenCode cover: its LIT status card in the sunset look, lit-loop at criterion 2/5, with the criteria listed, the word LITFAMILY over a setting sun, and OPENCODE lit in the bottom row of product names." /></a><br /><strong>LitOpenCode</strong> · OpenCode<br /><sub>lit-loop at criterion 2/5, with the criteria listed</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgrok"><img src="../assets/brand/exports/grok-cover.webp" width="400" alt="LitGrok cover: its LIT status card in the sunset look, litwork at work 3/7, with two agents and 12 tests passing, the word LITFAMILY over a setting sun, and GROK lit in the bottom row of product names." /></a><br /><strong>LitGrok</strong> · Grok Build<br /><sub>litwork at work 3/7, with two agents and 12 tests passing</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litmuse"><img src="../assets/brand/exports/muse-cover.webp" width="400" alt="LitMuse cover: its LIT status card in the sunset look, start-work at task 1/3 in litmuse status --card, with two lanes, the word LITFAMILY over a setting sun, and MUSE lit in the bottom row of product names." /></a><br /><strong>LitMuse</strong> · Muse Code<br /><sub>start-work at task 1/3 in <code>litmuse status --card</code>, with two lanes</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgravity"><img src="../assets/brand/exports/gravity-cover.webp" width="400" alt="LitGravity cover: its LIT status card in the sunset look, start-work at plan 1/3, with the last tools it used, the word LITFAMILY over a setting sun, and GRAVITY lit in the bottom row of product names." /></a><br /><strong>LitGravity</strong> · Antigravity CLI<br /><sub>start-work at plan 1/3, with the last tools it used</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litpi"><img src="../assets/brand/exports/pi-cover.webp" width="400" alt="LitPi cover: its LIT status card in the sunset look, a plan at 2/3 with a git push waiting for the user, the word LITFAMILY over a setting sun, and PI lit in the bottom row of product names." /></a><br /><strong>LitPi</strong> · pi and oh-my-pi<br /><sub>a plan at 2/3, with a git push waiting for you</sub></td></tr>
</table>

## Official packages

These eight packages are the official LitFamily builds. Each one is published to npm under the `@litfamily` scope from its own public repository, with npm provenance that links the package to the GitHub Actions run that built it.

| Product | Host | npm | Source |
| --- | --- | --- | --- |
| LitClaude | Claude Code | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | [wjgoarxiv/litclaude](https://github.com/wjgoarxiv/litclaude) |
| LitCodex | Codex CLI | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | [wjgoarxiv/litcodex](https://github.com/wjgoarxiv/litcodex) |
| LitOpenCode | OpenCode | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | [wjgoarxiv/litopencode](https://github.com/wjgoarxiv/litopencode) |
| LitHermes | Hermes Agent | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | [wjgoarxiv/lithermes](https://github.com/wjgoarxiv/lithermes) |
| LitGrok | Grok Build | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | [wjgoarxiv/litgrok](https://github.com/wjgoarxiv/litgrok) |
| LitMuse | Muse Code | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | [wjgoarxiv/litmuse](https://github.com/wjgoarxiv/litmuse) |
| LitGravity | Antigravity CLI | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity) |
| LitPi | pi, oh-my-pi | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | [wjgoarxiv/litpi](https://github.com/wjgoarxiv/litpi) |

To check that a copy is the official build, ask npm for its provenance. An official package prints the SLSA provenance type:

```sh
npm view @litfamily/litclaude dist.attestations.provenance.predicateType
# https://slsa.dev/provenance/v1
```

The older unscoped names (`litclaude-ai`, `lithermes-ai`, `litcodex-ai`, `litopencode`, `litgrok-ai`) were retired on 2026-09-16. A package published under one of those names today is not ours. To cite LitFamily, use the repository's [CITATION.cff](../CITATION.cff) ("Cite this repository" on GitHub). The method the products share is written up in a technical report: Go, W. (2026). *LitFamily Method: plan, prove, hand off. One workflow ported to seven coding-agent harnesses*. Zenodo. [doi:10.5281/zenodo.24052172](https://doi.org/10.5281/zenodo.24052172).

## Troubleshooting

Keep your existing configuration, and read the product's migration guide before replacing an installation. If an ownership check refuses a destination, keep the error and the existing files; do not delete state to force a retry.

Use the diagnostic and removal commands of your own product, such as `litgrok doctor` or `litopencode uninstall`.

For a problem, follow [Support](../SUPPORT.md): include the product and host version, the command with private parts removed, what you expected and what you saw. Say which part failed: the install, finding the skills, or finishing the task. Publishing, destructive actions and changes to access still need your project's own authorization.

## Wall of fame

LitFamily grows when people pass it on. Type `lit invite @<github-id>` as a prompt, and your product records who told you about it and unlocks a special card look on your machine. In LitGrok, run `litgrok invite @<github-id>` in a terminal. LitPi does not have this command. Nothing is sent anywhere. To be listed here, post `invited by @<github-id>` in the pinned "Who invited you?" thread in this repository's Discussions. Inviters are added by hand.

No one is listed yet.
