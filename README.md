<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/exports/litfamily-cover-motion-still.webp" /><img src="assets/brand/exports/litfamily-cover-motion.webp" width="100%" alt="LitFamily motion cover: a LIT status card in the sunset look. The word LITFAMILY in large pixel letters over a striped setting sun on a dark sea, the stage path interview, plan, work, review, done at the top, KEEP THE WORK LIT. in the corner, the nine hosts Claude Code, Codex CLI, Hermes Agent, OpenCode, Grok Build, Muse Code, Antigravity, pi and oh-my-pi listed on either side of the sun, and the eight product names along the bottom row." /></picture></p>
<p align="center"><a href="assets/brand/exports/litfamily-cover-motion-still.webp">View the still frame</a></p>

# LitFamily

**Keep the work lit.**

LitFamily makes AI coding agents check their own work before they say "done", and leave a note so the next session starts where this one stopped. It comes in eight versions for nine agents, because LitPi works in both pi and oh-my-pi. You install only the one you use.

<p align="center">
<img src="assets/brand/readme/badge-version.svg" alt="Release: npm" />
<img src="assets/brand/readme/badge-license.svg" alt="MIT license" />
<img src="assets/brand/readme/badge-family.svg" alt="Eight independent ports" />
<a href="https://doi.org/10.5281/zenodo.23964271"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.23964271.svg" alt="DOI 10.5281/zenodo.23964271" /></a>
</p>

You ask your agent for a feature. It writes the code and says it is finished, and a day later you find the tests never ran. You open a new session and explain the whole project again.

With LitFamily you put `lit` in front of the same request. The agent settles what "finished" means, makes the change, runs the checks, and tells you what it checked and what it could not. When you stop, it saves a note that the next session reads.

**[Pick yours](#pick-yours) · [First use](#first-use) · [What you see](#what-you-see) · [Extensions](#extensions) · [Learn more](#learn-more) · [한국어](README_ko-KR.md)**

## Pick yours

Find the agent you already use and run its line in a terminal. You need Node.js with npm, and the agent itself.

| Your agent | Install | Product page |
| --- | --- | --- |
| Claude Code | `npx @litfamily/litclaude install` | [LitClaude](https://github.com/wjgoarxiv/litclaude) |
| Codex CLI | `npx @litfamily/litcodex install` | [LitCodex](https://github.com/wjgoarxiv/litcodex) |
| OpenCode | `npx @litfamily/litopencode install` | [LitOpenCode](https://github.com/wjgoarxiv/litopencode) |
| Hermes Agent | `npx @litfamily/lithermes install` | [LitHermes](https://github.com/wjgoarxiv/lithermes) |
| Grok Build | `npx @litfamily/litgrok install` | [LitGrok](https://github.com/wjgoarxiv/litgrok) |
| Muse Code | `npx @litfamily/litmuse install` | [LitMuse](https://github.com/wjgoarxiv/litmuse) |
| Antigravity CLI (`agy`) | `npx @litfamily/litgravity install` | [LitGravity](https://github.com/wjgoarxiv/litgravity) |
| pi, oh-my-pi | `npx @litfamily/litpi install` | [LitPi](https://github.com/wjgoarxiv/litpi) |

The installer asks a few short questions and marks a default for each. To look first, add `--dry-run`: it shows what would change and installs nothing. If you have both pi and oh-my-pi, LitPi asks whether to go into both or only one. Restart your agent when it is done.

Four agents need one more step from you:

- **Codex CLI** asks you to review the LitCodex hooks the first time you open it. Approve them.
- **OpenCode**: press **Tab** and pick the `lit-loop` agent.
- **Grok Build**: run the install line inside your project, then trust the hooks with `/hooks-trust`.
- **Muse Code** runs hooks and agents only after you approve them. The installer asks you once.

[Node.js versions, checking and removing an install](docs/reference.md#installing) · [the Claude Code plugin marketplace](docs/marketplaces.md)

<details>
<summary>Let a coding agent install it</summary>

Paste this into the agent you already use. It shows you its plan and waits for your yes.

```text
Install the LitFamily product that matches the coding agent I use.
1. Ask me which agent I want it for if you can't tell: Claude Code, Codex CLI, OpenCode, Hermes Agent, Grok Build, Muse Code, Antigravity CLI (agy), pi or oh-my-pi. The matching products are LitClaude, LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse, LitGravity, and LitPi for both pi and oh-my-pi.
2. Open that product's README on GitHub (github.com/wjgoarxiv/<product name in lower case>) and follow the install prompt it gives for coding agents. Use only the official npm package @litfamily/<product name in lower case>.
3. Before you change anything, show me your plan and wait for my yes.
4. When it is installed, run the product's own check (doctor or status), tell me what was written and where, and tell me how to restart my agent so it loads.
```

</details>

## First use

Open your agent in a project and write your request the way you always do, with `lit` in front:

```text
lit fix the date parsing bug in src/dates.js, with a test
```

The agent fixes the bug, runs the test, and ends with a short report of what it checked and what is still open. A request without `lit` starts no LitFamily workflow.

These four are enough for most days, and they mean the same thing in every product:

| When you want to… | Type | What you get |
| --- | --- | --- |
| Get a task done and checked | `lit <task>` | The change, the checks that ran, and what is left |
| Plan before building | `lit plan <task>` | A written plan. No code changes until you approve it |
| Stop for now | `handoff` | Decisions and the next step, saved to a file |
| Come back | `lit now` | Where things stand and what you do now. `lit now detail` opens the board of all your recent sessions |

One word is spelled differently in four products: type `/lit-handoff` in LitHermes, and `lit handoff` in LitMuse, LitGravity and LitPi. In LitPi, `lit now detail` shows the open plans of the project you are in. [The words in each product, and the full workflow for bigger jobs](docs/reference.md#the-words-in-each-product)

## What you see

Each product draws its screens inside its own agent. These three come from the products' own code, with made-up projects.

**While it works,** a card shows the stage you are in, the next task and the helpers running beside it. This is LitCodex, in a second terminal window.

<p align="center"><img src="assets/showcase/codex-hud.webp" width="860" alt="The LitCodex card in a terminal window titled litcodex hud: lit-loop with interview and plan ticked and work 2/5 current, the next task Handle escaped quotes inside a quoted field, two helper lanes running, context 23%, 5h 31%, 1w 58%, branch main, and a pixel sunset." /></p>

**When a long run ends,** you get one report. Approve a plan and the agent works through it without asking you anything. Pushing, publishing and tagging are left to you: the report lists what was skipped, what is blocked, and the line that puts your files back. This is LitClaude.

<p align="center"><img src="assets/showcase/end-report.webp" width="860" alt="The LitClaude end-of-run report: start-work ended by itself and nothing waits for an answer; done 1 of 2 rows; blocked, the second task needs the release token; skipped, git push origin main; and the restore line litclaude-ai start-work restore work-pics." /></p>

**When you come back,** `lit now` in a new session gives you a short card: what changed, the one thing to do now, and what to type. This is LitClaude. (`lit adhd`, in the picture, is the same command.)

<p align="center"><img src="assets/showcase/adhd-verdict-en.webp" width="860" alt="The lit adhd card in LitClaude: since 09:10, 1 finished and 1 waiting on you; do now, approve or cancel the parked step of release-v2 in payments-api; type lit approve; why, and what happens if not; read 2/2 sessions." /></p>

[A screen from every product](docs/reference.md#screens) · [how long runs behave in each agent](docs/reference.md#long-runs)

## Extensions

Slides, Word reports, Excel workbooks, figures, web pages and short films come from the [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills) shelf. You don't have to set anything up. Ask for a deck, and the agent asks once whether to install the extension. After your yes it installs it and carries on with the deck.

[What each extension makes, with pictures](docs/reference.md#made-with-the-extension-pack)

## Learn more

| Page | What it covers |
| --- | --- |
| [Reference](docs/reference.md) | Every product's words and screens, long runs, official packages, troubleshooting, wall of fame |
| [Skill catalog](docs/skills.md) | Every skill in every product, with its source |
| [Release status](docs/release-status.md) | Current versions and release commits |
| [Marketplaces](docs/marketplaces.md) | Installing LitClaude as a Claude Code plugin, and the Codex route |
| [Brand artwork](assets/brand/README.md) | Covers, icons and social cards |
| [Technical report](https://doi.org/10.5281/zenodo.24052172) | The method the products share; cite with [CITATION.cff](CITATION.cff) |

Each product page has its own guide, settings and limits.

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

LitFamily is released under the [MIT license](LICENSE). Its names and logos follow the [trademark policy](TRADEMARK.md). LitMuse is an independent community project, not affiliated with Meta.
