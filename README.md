<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/exports/litfamily-cover-motion-still.webp" /><img src="assets/brand/exports/litfamily-cover-motion.webp" width="100%" alt="LitFamily motion cover: a LIT status card in the sunset look. The word LITFAMILY in large pixel letters over a striped setting sun on a dark sea, the stage path interview, plan, work, review, done at the top, KEEP THE WORK LIT. in the corner, the nine hosts Claude Code, Codex CLI, Hermes Agent, OpenCode, Grok Build, Muse Code, Antigravity, pi and oh-my-pi listed on either side of the sun, and the eight product names along the bottom row." /></picture></p>
<p align="center"><a href="assets/brand/exports/litfamily-cover-motion-still.webp">View the still frame</a></p>

# LitFamily

**Keep the work lit.**

LitFamily is a set of free add-ons for AI coding agents. With one installed, you put `lit` in front of a request. The agent then settles what "finished" means, makes the change, runs the checks, and tells you what it checked and what it could not.

It is for people who already use one of the agents below. Each agent has its own add-on, so you install one.

## Pick yours

| Your agent | Take this | Next |
| --- | --- | --- |
| Claude Code | [LitClaude](https://github.com/wjgoarxiv/litclaude) | [Install](#claude-code-litclaude) |
| Codex CLI | [LitCodex](https://github.com/wjgoarxiv/litcodex) | [Install](#codex-cli-litcodex) |
| OpenCode | [LitOpenCode](https://github.com/wjgoarxiv/litopencode) | [Install](#opencode-litopencode) |
| Hermes Agent | [LitHermes](https://github.com/wjgoarxiv/lithermes) | [Install](#hermes-agent-lithermes) |
| Grok Build | [LitGrok](https://github.com/wjgoarxiv/litgrok) | [Install](#grok-build-litgrok) |
| Muse Code | [LitMuse](https://github.com/wjgoarxiv/litmuse) | [Install](#muse-code-litmuse) |
| Antigravity CLI | [LitGravity](https://github.com/wjgoarxiv/litgravity) | [Install](#antigravity-cli-litgravity) |
| pi, oh-my-pi | [LitPi](https://github.com/wjgoarxiv/litpi) | [Install](#pi-and-oh-my-pi-litpi) |

**[Install](#install) · [First use](#first-use) · [What you get](#what-you-get) · [What you see](#what-you-see) · [How they differ](#how-the-agents-differ) · [Extensions](#extensions) · [한국어](README_ko-KR.md)**

## Install

You need the agent itself and Node.js with npm. Node.js 22.19 or later meets the stated need of every product. Run the line for your agent in a terminal, then do the step under it.

To look first, add `--dry-run`. It shows what would change and installs nothing. To take the add-on out again, write `uninstall` in place of `install`. With LitClaude, that looks like this:

```sh
npx @litfamily/litclaude install --dry-run
npx @litfamily/litclaude uninstall
```

The installer asks a few short questions and marks the answer Enter gives. One of them offers extra skills for slides, documents and films. Enter leaves those out, and you can add them later.

### Claude Code: LitClaude

```sh
npx @litfamily/litclaude install
```

**Then:** quit Claude Code and start it again. Nothing is left to approve.

### Codex CLI: LitCodex

```sh
npx @litfamily/litcodex install
```

**Then:** restart Codex. It asks whether the LitCodex hooks may run; these are the small scripts that read the word `lit`. Approve them. Until you do, `lit` does nothing.

### OpenCode: LitOpenCode

```sh
npx @litfamily/litopencode install
```

**Then:** restart OpenCode. It opens on the `lit-loop` agent. If you see another name, press **Tab** until `lit-loop` shows. You need OpenCode 1.18.29 or later, or OpenCode 2.

### Hermes Agent: LitHermes

```sh
npx @litfamily/lithermes install
```

**Then:** restart Hermes, and its gateway too if one is running. You need Hermes Agent 0.21.3 or later.

### Grok Build: LitGrok

Run this inside the project you want to use it in:

```sh
npx @litfamily/litgrok install
```

**Then:** restart Grok Build from the project's Git root, type `/hooks-trust`, and trust the LitGrok hooks. Until you do, the skills work, but nothing stops a push during a long run.

### Muse Code: LitMuse

```sh
npx @litfamily/litmuse install
```

**During the install:** press `y` at **Approvals**. Enter means No there, and without the approval a plain `lit` request, the guard and the handoff note stay off. If you said No, run the line again.

**Then:** quit Muse and start it again.

### Antigravity CLI: LitGravity

```sh
npx @litfamily/litgravity install
```

**During the install:** press `y` when it asks whether to install LitGravity. Enter means No there, and nothing is installed.

**Then:** if `agy` is open, quit it and start it again.

### pi and oh-my-pi: LitPi

```sh
npx @litfamily/litpi install
```

If you have both programs, it asks which of them should get LitPi. You need Node.js 22.19 or later, git and bash.

**Then:** quit the program, start it again, and type `lit doctor`. It names anything that is missing.

[More about installing](docs/reference.md#installing) · [the Claude Code plugin marketplace](docs/marketplaces.md)

<details>
<summary>Let a coding agent install it</summary>

Paste this into the agent you already use. It shows you its plan and waits for your yes.

```text
Install the LitFamily product that matches the coding agent I use.
1. Ask me which agent I want it for if you can't tell: Claude Code, Codex CLI, OpenCode, Hermes Agent, Grok Build, Muse Code, Antigravity CLI (agy), pi or oh-my-pi. The matching products are LitClaude, LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse, LitGravity, and LitPi for both pi and oh-my-pi.
2. Open that product's README on GitHub (github.com/wjgoarxiv/<product name in lower case>) and follow the install prompt it gives for coding agents. Use only the official npm package @litfamily/<product name in lower case>.
3. Before you change anything, show me your plan and wait for my yes.
4. When it is installed, run the product's own check (doctor or status), tell me what was written and where, and tell me how to restart my agent so it loads and which approvals only I can give.
```

</details>

## First use

Open your agent in a project and write your request the way you always do, with `lit` in front:

```text
lit fix the date parsing bug in src/dates.js, with a test
```

The agent fixes the bug, runs the test, and ends with a short report of what it checked and what is still open.

These four are enough for most days:

| Type | What you get |
| --- | --- |
| `lit <task>` | The change, the checks that ran, and what is left |
| `lit plan <task>` | A written plan. The work starts when you answer `yes` |
| `handoff` | You stop for now. Decisions and the next step go into a file |
| `lit now` | You come back. It says where things stand and what you do now |

Four products spell `handoff` in another way: type `lit handoff` in LitMuse, LitGravity and LitPi, and `/lit-handoff` in LitHermes.

A request without `lit` starts no LitFamily workflow. If a message only asks where things stand, such as "What should I do now?", you still get the `lit now` answer.

[All words, product by product](docs/reference.md#the-words-in-each-product)

## What you get

### 1. You know what was checked

You ask an agent for a feature. It says it is finished, and a day later you find the tests never ran. With `lit`, the report at the end names the checks that ran, their results, and what is still unverified. Do open the result yourself as well: the LIT mark on the screen says that the workflow started, and it is no proof that the task is done.

### 2. A plan can run while you are away

Write a plan with `lit plan <task>` and answer `yes`. The agent works through it and stops asking you things. A push, a release, a tag or a new version number is left to you, and so is a commit the plan did not announce. At the end you get one list: what is done, what is blocked and why, and what is left for you.

How firmly those steps are held back depends on the agent. In Antigravity CLI it is only an instruction the model follows. [See the differences](#how-the-agents-differ) before you leave a run alone.

### 3. You can put the files back

Before the first step of such a run, the product copies your project files. If you don't like the result, the last report gives you the line that puts them back. In LitPi you type `lit undo`.

Files with secrets, `node_modules` and very large files are not in the copy, and a push cannot be taken back. Use git in the project: without it, all products except LitPi make no copy and ask you before risky steps.

### 4. You come back without explaining it all again

The handoff note keeps your decisions and the next step. In a new session, `lit now` tells you where things stand and the one thing to do now. LitPi looks at the project you are in; the others look at your recent sessions.

### Also in every product

- a review of finished work
- research with sources
- questions that turn a vague idea into a clear goal
- a test of a plan's weak points before you run it
- brainstorming with scored options
- editing English and Korean text so it sounds like you

[Every skill in every product](docs/skills.md)

## What you see

These are the products' own screens, taken with example projects.

**While it works,** a card shows the stage, the next task and the helpers running beside it. This is LitCodex, in a second terminal window.

<p align="center"><img src="assets/showcase/codex-hud.webp" width="860" alt="The LitCodex card in a terminal window titled litcodex hud: lit-loop with interview and plan ticked and work 2/5 current, the next task Handle escaped quotes inside a quoted field, two helper lanes running, context 23%, 5h 31%, 1w 58%, branch main, and a pixel sunset." /></p>

**When a long run ends,** you get one report. This is LitClaude. If your terminal does not know the command in the last line, write `npx @litfamily/litclaude` in place of `litclaude-ai`.

<p align="center"><img src="assets/showcase/end-report.webp" width="860" alt="The LitClaude end-of-run report: start-work ended by itself and nothing waits for an answer; done 1 of 2 rows; blocked, the second task needs the release token; skipped, git push origin main; and the restore line litclaude-ai start-work restore work-pics." /></p>

**When you come back,** a short card names the one thing to do now. This is LitGravity. (`lit adhd`, in the picture, is the same command as `lit now`.)

<p align="center"><img src="assets/showcase/gravity-adhd.webp" width="860" alt="lit adhd in an agy window: Since 08:07, 0 finished, 1 waiting on you; Do now: answer the question in greet-cli; Type: nothing, answer in greet-cli; why and what happens if not; Read 2/2 sessions." /></p>

[A screen from every product](docs/reference.md#screens)

## How the agents differ

The words are nearly the same everywhere. What an add-on can do depends on what the agent lets it do.

**Who holds back a push during a run?**

- LitClaude, LitOpenCode and LitHermes block it and list it in the report.
- LitCodex, LitGrok and LitMuse do the same once you have approved their hooks.
- LitPi blocks it and puts it on a waiting list. `lit approve x` runs it.
- LitGravity can only tell the model to leave it alone, because Antigravity CLI gives a plugin no way to stop a command. Stay nearby or keep a backup.

**Does a run go on to the end?** In Hermes Agent a run can stop when a turn ends. Your next message carries it on.

**Where is the card?**

- On from the start: LitClaude, LitOpenCode, LitPi, and LitHermes in `hermes --tui` while a goal is open.
- In a second window: LitCodex with `litcodex hud`, LitMuse with `npx @litfamily/litmuse status --card --watch`.
- When you switch it on at install: LitGrok with `--user --status-line`, LitGravity with `--status-line`.

**Is the handoff note written without asking?** LitCodex and LitOpenCode do it when the conversation has filled 40% of the space the model can read. In the others you choose a percentage first. LitGravity also saves a small note each time a turn with `lit` work ends.

[The full comparison, with the source of each answer](docs/reference.md#compare-the-products)

## Extensions

Slides, Word reports, Excel workbooks, figures, web pages, short films and 3D scenes come from 17 extra skills in [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills). Ask for a deck, and the agent asks once whether to install the skill. After your yes it installs it and makes the deck.

The 3D skills are the exception. Only LitPi offers them when you ask for something in 3D. In the other products, say yes to the extra skills during the install, or add them later as [the reference](docs/reference.md#made-with-the-extension-pack) shows. Rendering needs Blender, which you install yourself.

## Learn more

| Page | What it covers |
| --- | --- |
| [Reference](docs/reference.md) | The full comparison, every product's words and screens, long runs, official packages, troubleshooting |
| [Skill catalog](docs/skills.md) | Every skill in every product, with its source |
| [Release status](docs/release-status.md) | The versions the catalog was made from, with their commits |
| [Marketplaces](docs/marketplaces.md) | LitClaude as a Claude Code plugin, and the Codex route |
| [Brand artwork](assets/brand/README.md) | Covers, icons and social cards |
| [Technical report](https://doi.org/10.5281/zenodo.24052172) | The method the products share; cite with [CITATION.cff](CITATION.cff) |

Each product page has its own guide, settings and limits.

<p align="center">
<img src="assets/brand/readme/badge-version.svg" alt="Release: npm" />
<img src="assets/brand/readme/badge-license.svg" alt="MIT license" />
<img src="assets/brand/readme/badge-family.svg" alt="Eight independent ports" />
<a href="https://doi.org/10.5281/zenodo.23964271"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.23964271.svg" alt="DOI 10.5281/zenodo.23964271" /></a>
</p>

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

## Contributing and licence

Found a broken link or a wrong line here? Start with the [contributing guide](CONTRIBUTING.md). A bug in one product belongs in that product's repository. For help see [support](SUPPORT.md), and report security problems as [security](SECURITY.md) describes. There is also a [code of conduct](CODE_OF_CONDUCT.md) and a [privacy page](PRIVACY.md).

LitFamily is released under the [MIT license](LICENSE). Its names and logos follow the [trademark policy](TRADEMARK.md). LitFamily is an independent community project. The makers of the nine agents did not write it and are not affiliated with it. For Muse Code, that maker is Meta.
