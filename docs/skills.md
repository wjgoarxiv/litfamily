# Skill distribution and compatibility

The catalog covers **all 361 tracked SKILL.md documents** in seven immutable product snapshots, including **313 native entries** (70 of them extension pointers), nested modes, vendor references and two test fixtures. It does not count supporting documents as additional independently installed skills. The [machine-readable inventory](skill-inventory.json) includes every source path, content hash, host, role, local Markdown reference and observed host-contract evidence; direct exports are recorded separately with their complete file closure.

Every native contract remains associated with its original harness. A common skill name does not imply interchangeable prompts, callable tools or installation paths. Catalog classification is conservative: `host-dependent` means the native contract cannot be claimed as cross-host from a file copy; it is not a claim that every entry necessarily requires a separate executable.

## Assessed source identities and licenses

Every catalog entry links to its exact file in an immutable product snapshot. All seven sources are the 2026-12-27 release commits listed in the [release status](release-status.md); all seven are published to npm. The product commit, source path and content hash preserve distinct host variants even when their skill IDs match.

| Product | Released version | Public release commit | Source license |
|---|---|---|---|
| Claude Code | 1.1.18 | [e8cc68a23bf326211c4fb987bb5c2acad9ac835c](https://github.com/wjgoarxiv/litclaude/tree/e8cc68a23bf326211c4fb987bb5c2acad9ac835c) | [MIT](../licenses/claude-MIT.txt) |
| Hermes Agent | 1.1.21 | [3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc](https://github.com/wjgoarxiv/lithermes/tree/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc) | [MIT](../licenses/hermes-MIT.txt) |
| Codex CLI | 1.1.21 | [daf11eaa3c57cbc7081d1c535dd79c4dad176d16](https://github.com/wjgoarxiv/litcodex/tree/daf11eaa3c57cbc7081d1c535dd79c4dad176d16) | [MIT](../licenses/codex-MIT.txt) |
| OpenCode | 1.1.22 | [492ef24d844701bc7e8e64be602e0dab0a100bd2](https://github.com/wjgoarxiv/litopencode/tree/492ef24d844701bc7e8e64be602e0dab0a100bd2) | [MIT](../licenses/opencode-MIT.txt) |
| Grok Build | 1.1.19 | [0cb7ba62633e516edf44264fa93acf4003d7228d](https://github.com/wjgoarxiv/litgrok/tree/0cb7ba62633e516edf44264fa93acf4003d7228d) | [MIT](../licenses/grok-MIT.txt) |
| Muse Code | 1.1.20 | [a6e7be1da7d2aed340da56e11a373be4d0c4c9ad](https://github.com/wjgoarxiv/litmuse/tree/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad) | [MIT](../licenses/muse-MIT.txt) |
| Antigravity CLI (agy) | 1.1.20 | [e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8](https://github.com/wjgoarxiv/litgravity/tree/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8) | [MIT](../licenses/gravity-MIT.txt) |

The machine-readable product records include `sourceCommit`, `sourceUrl`, `licensePath`, `licenseSha256` and `licenseBytes`; hub verification checks the distributed license bytes and source-link consistency.

## Verified standalone export

`skills/grok/lit-humanizer/` exports `.grok/skills/lit-humanizer/` from the LitGrok 1.1.19 public release commit [`0cb7ba62633e516edf44264fa93acf4003d7228d`](https://github.com/wjgoarxiv/litgrok/tree/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-humanizer). The export includes its Grok Build entrypoint, references, examples, fixtures, assets, rules, helper scripts and `NOTICE`. Its Windows/Python process helper is vendored from the adjacent `litgrok` skill in that same snapshot, and two imports point to the local copy. The inventory records original source hashes, the helper dependency, the two import adaptations, the fixture’s equivalent Unicode category ranges and Python flag mapping, the rules-parser module extraction, and every distributed file hash. The skill retains Grok Build host requirements and makes no cross-host behavior claim.

With Node.js 22.20 or later, from a disposable project, use the absolute path to your clone of this hub in place of `/absolute/path/to/litfamily`:

```sh
DISABLE_TELEMETRY=1 npx --yes skills@1.5.23 add /absolute/path/to/litfamily --list
DISABLE_TELEMETRY=1 npx --yes skills@1.5.23 add /absolute/path/to/litfamily --skill lit-humanizer --agent grok --copy --yes
DISABLE_TELEMETRY=1 npx --yes skills@1.5.23 remove lit-humanizer --agent grok --yes
```

The first command lists. The second writes a project-local skill copy. The third removes that selected skill through the same CLI. Review existing skill ownership before using these commands in a real project. `--yes` accepts prompts; it is not a dry run. The commands use a local checkout of `wjgoarxiv/litfamily`; a remote `skills add` from GitHub has not been verified.

The third-party [skills CLI](https://github.com/vercel-labs/skills) copies a selected skill directory; it does not install a product's hooks, plugin manifest, Python registration, native components or host configuration. Its listing can deduplicate equal skill names. Exporting every variant under one common name without a host-specific source selection would therefore be ambiguous.

## Distribution scope and source selection

This hub provides the complete catalog, [native product installation routes](../README.md#pick-yours), and direct exports whose independent directory closure has been verified. Install the matching product for its complete host integration. The catalog also preserves nested modes, vendor references and test fixtures for source discovery; those documents are not additional standalone installations.

The only current direct export is the Grok Build `lit-humanizer` directory listed above. Equal skill IDs in different products remain separate records identified by product, source path and commit. The direct export selects the Grok source explicitly; it does not merge, rename or replace the other native variants. Candidate source directories are not shipped exports. Product installation remains the supported path for LitGrok's complete native integration.

Universal standalone adaptation is outside this distribution scope. No runtime files or state are shared between products by this hub.

Concrete examples: LitClaude skill contracts require Claude plugin discovery and command/hook context; copying a skill cannot install those surfaces. LitHermes contracts name Python plugin registration and host-owned tools. LitCodex `comment-checker` documents a product PostToolUse wrapper and an optional checker engine. LitOpenCode `start-work` relies on command routing, config hooks and the code-owned lifecycle; copying its text cannot switch agents. Grok `lit-scientific-visualization` is now a pointer stub: the full skill and its vendored scientific-visualization source moved together to the `figures` extension, so copying the stub copies no figure engine.

LitMuse skill contracts use Muse plugin discovery and capability approvals; LitGravity contracts use agy plugin discovery, PreInvocation routing and host-owned tools. Neither ships an engine runtime any more; the document, figure and film engines left with the extensions, and each extension sets up its own. Neither is a standalone cross-host export.

## Complete native catalog

`Native product` below means the original product distribution is the supported path. `Standalone Grok` identifies only the verified matching-host export.

On 2026-11-10 the content-production skills moved to the separate [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills) extension repository: `lit-docx` (Word documents) to the `documents` family, `lit-pptx` (PowerPoint decks) to `decks`, `lit-diagram-drawer`, `lit-schematic` and `lit-scientific-visualization` to `figures`, `lit-typographic-motion` and `readme-studio` to `video-covers`, and `frontend-ui-ux` and `visual-qa` to `design`. Every product keeps a same-name pointer stub for each of the nine, so the old routes still answer: the agent offers the extension with one y/N question and installs it on a yes; those rows read `Pointer to the … extension` below. The inventory marks them `extension-pointer` and names the family. `lit-xlsx` (Excel workbooks) lives in the `sheets` family; LitClaude has kept a pointer for it since that move, and since the 2026-12-17 releases every other product keeps one too.

The core stays in every product: the `lit` route, planning, execution, review, research, goals, handoffs, `lit-humanizer` for English and Korean prose revision, and the rest of the workflow skills. `lit-adhd` answers where things stand and what to do now: `lit now` and `lit adhd` are the same command, and `lit-rewind` remains an alias. The 2026-12-26 releases removed `lit recap` and the map it drew. Since the 2026-11-09 releases, `ultra-brainstorm`, wide ideation that fans out cheap idea agents and returns a judged short list, has joined all seven products, and `lit-team`, which turns the session into the orchestrator of a parallel team, joins LitHermes and LitOpenCode.

### Claude Code — 1.1.18

43 native entries, 10 of them extension pointers; 21 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugins/litclaude/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugins/litclaude/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugins/litclaude/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [plugins/litclaude/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugins/litclaude/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugins/litclaude/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugins/litclaude/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugins/litclaude/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugins/litclaude/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugins/litclaude/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugins/litclaude/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugins/litclaude/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugins/litclaude/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugins/litclaude/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugins/litclaude/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugins/litclaude/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugins/litclaude/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [plugins/litclaude/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugins/litclaude/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugins/litclaude/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugins/litclaude/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugins/litclaude/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugins/litclaude/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugins/litclaude/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugins/litclaude/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugins/litclaude/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugins/litclaude/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugins/litclaude/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugins/litclaude/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [plugins/litclaude/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugins/litclaude/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugins/litclaude/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugins/litclaude/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugins/litclaude/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugins/litclaude/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugins/litclaude/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugins/litclaude/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugins/litclaude/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugins/litclaude/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugins/litclaude/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugins/litclaude/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugins/litclaude/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugins/litclaude/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/skills/wikify/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [plugins/litclaude/vendor/autoconference/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/analyze/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/analyze/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/autoconference/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/debate/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/debate/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/plan/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/plan/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/resume/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/resume/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/ship/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/ship/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/survey/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoconference/skills/survey/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/autoresearch/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/debug/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/debug/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/fix/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/fix/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/learn/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/learn/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/plan/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/plan/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/predict/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/predict/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/reason/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/reason/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/scenario/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/scenario/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/security/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/security/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/ship/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/autoresearch/skills/ship/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/handoff/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/llm-wikify/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/e8cc68a23bf326211c4fb987bb5c2acad9ac835c/plugins/litclaude/vendor/llm-wikify/SKILL.md) — vendor-reference

### Hermes Agent — 1.1.21

42 native entries, 10 of them extension pointers; 23 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-init/SKILL.md) |
| `lit-plan` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/refactor/SKILL.md) |
| `review-work` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/review-work/SKILL.md) |
| `rules` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/rules/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/rules/SKILL.md) |
| `start-work` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/analyze/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/analyze/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/core/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/core/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/debate/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/debate/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/plan/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/plan/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/resume/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/resume/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/ship/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/ship/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/survey/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/survey/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/core/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/core/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/debug/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/debug/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/fix/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/fix/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/learn/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/learn/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/plan/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/plan/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/predict/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/predict/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/reason/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/reason/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/scenario/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/scenario/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/security/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/security/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/ship/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/ship/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/ingest/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/ingest/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/init/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/init/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/lint/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/lint/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/query/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/query/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/save/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/save/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc/packages/lithermes-installer/assets/lithermes-plugin/vendor/handoff/SKILL.md) — vendor-reference

### Codex CLI — 1.1.21

48 native entries, 10 of them extension pointers; 2 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugins/litcodex/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugins/litcodex/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugins/litcodex/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/browser-drive/SKILL.md) |
| `coding-session-audit` | Native product | [plugins/litcodex/skills/coding-session-audit/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/coding-session-audit/SKILL.md) |
| `comment-checker` | Native product | [plugins/litcodex/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugins/litcodex/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugins/litcodex/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugins/litcodex/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugins/litcodex/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugins/litcodex/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugins/litcodex/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugins/litcodex/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugins/litcodex/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugins/litcodex/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugins/litcodex/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugins/litcodex/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugins/litcodex/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugins/litcodex/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-docx/SKILL.md) |
| `lit-fetch` | Native product | [plugins/litcodex/skills/lit-fetch/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-fetch/SKILL.md) |
| `lit-handoff` | Native product | [plugins/litcodex/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugins/litcodex/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugins/litcodex/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugins/litcodex/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugins/litcodex/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugins/litcodex/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugins/litcodex/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugins/litcodex/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugins/litcodex/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugins/litcodex/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugins/litcodex/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugins/litcodex/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lit-xlsx/SKILL.md) |
| `litcodex-contribute-bug-fix` | Native product | [plugins/litcodex/skills/litcodex-contribute-bug-fix/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/litcodex-contribute-bug-fix/SKILL.md) |
| `litcodex-doctor` | Native product | [plugins/litcodex/skills/litcodex-doctor/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/litcodex-doctor/SKILL.md) |
| `litcodex-report-bug` | Native product | [plugins/litcodex/skills/litcodex-report-bug/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/litcodex-report-bug/SKILL.md) |
| `litgoal` | Native product | [plugins/litcodex/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugins/litcodex/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugins/litcodex/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugins/litcodex/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugins/litcodex/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugins/litcodex/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugins/litcodex/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugins/litcodex/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugins/litcodex/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugins/litcodex/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugins/litcodex/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugins/litcodex/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugins/litcodex/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugins/litcodex/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/skills/wikify/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [packages/litcodex-ai/src/install/test-fixtures/legacy-lit-korean/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/packages/litcodex-ai/src/install/test-fixtures/legacy-lit-korean/SKILL.md) — test-fixture
- [plugins/litcodex/vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/daf11eaa3c57cbc7081d1c535dd79c4dad176d16/plugins/litcodex/vendor/handoff/SKILL.md) — vendor-reference

### OpenCode — 1.1.22

51 native entries, 10 of them extension pointers; 2 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `agent-roster` | Native product | [skills/agent-roster/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/agent-roster/SKILL.md) |
| `autoconference` | Native product | [skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/deep-interview/SKILL.md) |
| `doctor-installer` | Native product | [skills/doctor-installer/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/doctor-installer/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-docx/SKILL.md) |
| `lit-fetch` | Native product | [skills/lit-fetch/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-fetch/SKILL.md) |
| `lit-handoff` | Native product | [skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-init/SKILL.md) |
| `lit-plan` | Native product | [skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/lsp/SKILL.md) |
| `native-goal-verdict` | Native product | [skills/native-goal-verdict/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/native-goal-verdict/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/refactor/SKILL.md) |
| `reference-benchmark-claims` | Native product | [skills/reference-benchmark-claims/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/reference-benchmark-claims/SKILL.md) |
| `release-guardrails` | Native product | [skills/release-guardrails/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/release-guardrails/SKILL.md) |
| `review-work` | Native product | [skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/review-work/SKILL.md) |
| `rules` | Native product | [skills/rules/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/rules/SKILL.md) |
| `search-workflow-ideas` | Native product | [skills/search-workflow-ideas/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/search-workflow-ideas/SKILL.md) |
| `start-work` | Native product | [skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/structural-search/SKILL.md) |
| `tool-guards` | Native product | [skills/tool-guards/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/tool-guards/SKILL.md) |
| `ultra-brainstorm` | Native product | [skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/wikify/SKILL.md) |
| `workflow-loop` | Native product | [skills/workflow-loop/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/skills/workflow-loop/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [test/fixtures/retired-lit-korean/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/test/fixtures/retired-lit-korean/SKILL.md) — test-fixture
- [vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/492ef24d844701bc7e8e64be602e0dab0a100bd2/vendor/handoff/SKILL.md) — vendor-reference

### Grok Build — 1.1.19

43 native entries, 10 of them extension pointers; 0 supporting skill documents.

The `lit-humanizer` row is the standalone export described above, copied from this same public release commit.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [.grok/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [.grok/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [.grok/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [.grok/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [.grok/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [.grok/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [.grok/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [.grok/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [.grok/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [.grok/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [.grok/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [.grok/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [.grok/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [.grok/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [.grok/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [.grok/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [.grok/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [.grok/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [.grok/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Standalone Grok | [.grok/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [.grok/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-init/SKILL.md) |
| `lit-plan` | Native product | [.grok/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [.grok/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [.grok/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [.grok/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [.grok/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [.grok/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [.grok/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [.grok/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/litgoal/SKILL.md) |
| `litgrok` | Native product | [.grok/skills/litgrok/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/litgrok/SKILL.md) |
| `litresearch` | Native product | [.grok/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [.grok/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [.grok/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [.grok/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [.grok/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [.grok/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/refactor/SKILL.md) |
| `review-work` | Native product | [.grok/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/review-work/SKILL.md) |
| `rules` | Native product | [.grok/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/rules/SKILL.md) |
| `start-work` | Native product | [.grok/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [.grok/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [.grok/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [.grok/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [.grok/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/0cb7ba62633e516edf44264fa93acf4003d7228d/.grok/skills/wikify/SKILL.md) |

### Muse Code — 1.1.20

43 native entries, 10 of them extension pointers; 0 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugin/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugin/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugin/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [plugin/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugin/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugin/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugin/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugin/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugin/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugin/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugin/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugin/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugin/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugin/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugin/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugin/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugin/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [plugin/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugin/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugin/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugin/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugin/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugin/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugin/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugin/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugin/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugin/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugin/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugin/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [plugin/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugin/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugin/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugin/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugin/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugin/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugin/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugin/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugin/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugin/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugin/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugin/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugin/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugin/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/a6e7be1da7d2aed340da56e11a373be4d0c4c9ad/plugin/skills/wikify/SKILL.md) |

### Antigravity CLI (agy) — 1.1.20

43 native entries, 10 of them extension pointers; 0 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugin/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugin/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugin/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [plugin/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugin/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugin/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugin/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugin/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugin/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugin/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugin/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugin/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugin/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugin/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugin/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugin/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugin/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [plugin/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugin/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugin/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugin/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugin/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugin/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugin/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugin/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugin/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugin/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugin/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugin/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [plugin/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugin/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugin/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugin/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugin/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugin/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugin/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugin/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugin/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugin/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugin/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugin/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugin/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugin/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8/plugin/skills/wikify/SKILL.md) |
