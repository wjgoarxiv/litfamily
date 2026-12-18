# Skill distribution and compatibility

The catalog covers **all 361 tracked SKILL.md documents** in seven immutable product snapshots, including **313 native entries** (70 of them extension pointers), nested modes, vendor references and two test fixtures. It does not count supporting documents as additional independently installed skills. The [machine-readable inventory](skill-inventory.json) includes every source path, content hash, host, role, local Markdown reference and observed host-contract evidence; direct exports are recorded separately with their complete file closure.

Every native contract remains associated with its original harness. A common skill name does not imply interchangeable prompts, callable tools or installation paths. Catalog classification is conservative: `host-dependent` means the native contract cannot be claimed as cross-host from a file copy; it is not a claim that every entry necessarily requires a separate executable.

## Assessed source identities and licenses

Every catalog entry links to its exact file in an immutable product snapshot. All seven sources are the 2026-12-18 release commits listed in the [release status](release-status.md); all seven are published to npm. The product commit, source path and content hash preserve distinct host variants even when their skill IDs match.

| Product | Released version | Public release commit | Source license |
|---|---|---|---|
| Claude Code | 1.1.1 | [d086f07037b1fa757e3be5ebe35843336457fc74](https://github.com/wjgoarxiv/litclaude/tree/d086f07037b1fa757e3be5ebe35843336457fc74) | [MIT](../licenses/claude-MIT.txt) |
| Hermes Agent | 1.1.3 | [86edf894060cb17a31ea895e459a788a13ec9ba6](https://github.com/wjgoarxiv/lithermes/tree/86edf894060cb17a31ea895e459a788a13ec9ba6) | [MIT](../licenses/hermes-MIT.txt) |
| Codex CLI | 1.1.3 | [503309c33526020514eab2c9a2a8a1cf32c9b4b6](https://github.com/wjgoarxiv/litcodex/tree/503309c33526020514eab2c9a2a8a1cf32c9b4b6) | [MIT](../licenses/codex-MIT.txt) |
| OpenCode | 1.1.3 | [1b8e260a01020c3d94215059393e9432908eb7ec](https://github.com/wjgoarxiv/litopencode/tree/1b8e260a01020c3d94215059393e9432908eb7ec) | [MIT](../licenses/opencode-MIT.txt) |
| Grok Build | 1.1.2 | [11d2288c8d5f376a41ed4aafc7d66cdc6614668a](https://github.com/wjgoarxiv/litgrok/tree/11d2288c8d5f376a41ed4aafc7d66cdc6614668a) | [MIT](../licenses/grok-MIT.txt) |
| Muse Code | 1.1.2 | [618d0a3ed09885e9261d64bd24d95b91be088f2a](https://github.com/wjgoarxiv/litmuse/tree/618d0a3ed09885e9261d64bd24d95b91be088f2a) | [MIT](../licenses/muse-MIT.txt) |
| Antigravity CLI (agy) | 1.1.2 | [2557a708deeb612e32f8cb38b52f8f8562a7d75a](https://github.com/wjgoarxiv/litgravity/tree/2557a708deeb612e32f8cb38b52f8f8562a7d75a) | [MIT](../licenses/gravity-MIT.txt) |

The machine-readable product records include `sourceCommit`, `sourceUrl`, `licensePath`, `licenseSha256` and `licenseBytes`; hub verification checks the distributed license bytes and source-link consistency.

## Verified standalone export

`skills/grok/lit-humanizer/` exports `.grok/skills/lit-humanizer/` from the LitGrok 1.1.2 public release commit [`11d2288c8d5f376a41ed4aafc7d66cdc6614668a`](https://github.com/wjgoarxiv/litgrok/tree/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-humanizer). The export includes its Grok Build entrypoint, references, examples, fixtures, assets, rules, helper scripts and `NOTICE`. Its Windows/Python process helper is vendored from the adjacent `litgrok` skill in that same snapshot, and two imports point to the local copy. The inventory records original source hashes, the helper dependency, the two import adaptations, the fixture’s equivalent Unicode category ranges and Python flag mapping, the rules-parser module extraction, and every distributed file hash. The skill retains Grok Build host requirements and makes no cross-host behavior claim.

With Node.js 22.20 or later, from a disposable project, use the absolute path to your clone of this hub in place of `/absolute/path/to/litfamily`:

```sh
DISABLE_TELEMETRY=1 npx --yes skills@1.5.23 add /absolute/path/to/litfamily --list
DISABLE_TELEMETRY=1 npx --yes skills@1.5.23 add /absolute/path/to/litfamily --skill lit-humanizer --agent grok --copy --yes
DISABLE_TELEMETRY=1 npx --yes skills@1.5.23 remove lit-humanizer --agent grok --yes
```

The first command lists. The second writes a project-local skill copy. The third removes that selected skill through the same CLI. Review existing skill ownership before using these commands in a real project. `--yes` accepts prompts; it is not a dry run. The commands use a local checkout of `wjgoarxiv/litfamily`; a remote `skills add` from GitHub has not been verified.

The third-party [skills CLI](https://github.com/vercel-labs/skills) copies a selected skill directory; it does not install a product's hooks, plugin manifest, Python registration, native components or host configuration. Its listing can deduplicate equal skill names. Exporting every variant under one common name without a host-specific source selection would therefore be ambiguous.

## Distribution scope and source selection

This hub provides the complete catalog, [native product installation routes](../README.md#install), and direct exports whose independent directory closure has been verified. Install the matching product for its complete host integration. The catalog also preserves nested modes, vendor references and test fixtures for source discovery; those documents are not additional standalone installations.

The only current direct export is the Grok Build `lit-humanizer` directory listed above. Equal skill IDs in different products remain separate records identified by product, source path and commit. The direct export selects the Grok source explicitly; it does not merge, rename or replace the other native variants. Candidate source directories are not shipped exports. Product installation remains the supported path for LitGrok's complete native integration.

Universal standalone adaptation is outside this distribution scope. No runtime files or state are shared between products by this hub.

Concrete examples: LitClaude skill contracts require Claude plugin discovery and command/hook context; copying a skill cannot install those surfaces. LitHermes contracts name Python plugin registration and host-owned tools. LitCodex `comment-checker` documents a product PostToolUse wrapper and an optional checker engine. LitOpenCode `start-work` relies on command routing, config hooks and the code-owned lifecycle; copying its text cannot switch agents. Grok `lit-scientific-visualization` is now a pointer stub: the full skill and its vendored scientific-visualization source moved together to the `figures` extension, so copying the stub copies no figure engine.

LitMuse skill contracts use Muse plugin discovery and capability approvals; LitGravity contracts use agy plugin discovery, PreInvocation routing and host-owned tools. Neither ships an engine runtime any more; the document, figure and film engines left with the extensions, and each extension sets up its own. Neither is a standalone cross-host export.

## Complete native catalog

`Native product` below means the original product distribution is the supported path. `Standalone Grok` identifies only the verified matching-host export.

On 2026-11-10 the content-production skills moved to the separate [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills) extension repository: `lit-docx` (Word documents) to the `documents` family, `lit-pptx` (PowerPoint decks) to `decks`, `lit-diagram-drawer`, `lit-schematic` and `lit-scientific-visualization` to `figures`, `lit-typographic-motion` and `readme-studio` to `video-covers`, and `frontend-ui-ux` and `visual-qa` to `design`. Every product keeps a same-name pointer stub for each of the nine, so the old routes still answer with the install line; those rows read `Pointer to the … extension` below. The inventory marks them `extension-pointer` and names the family. `lit-xlsx` (Excel workbooks) lives in the `sheets` family; LitClaude has kept a pointer for it since that move, and since the 2026-12-17 releases every other product keeps one too.

The core stays in every product: the `lit` route, planning, execution, review, research, goals, handoffs, `lit-humanizer` for English and Korean prose revision, and the rest of the workflow skills. `lit-adhd` now also opens the session recap (`lit adhd recap`), so `lit-recap` is no longer a separate skill; `lit-rewind` remains an alias of `lit-adhd`. Since the 2026-11-09 releases, `ultra-brainstorm`, wide ideation that fans out cheap idea agents and returns a judged short list, has joined all seven products, and `lit-team`, which turns the session into the orchestrator of a parallel team, joins LitHermes and LitOpenCode.

### Claude Code — 1.1.1

43 native entries, 10 of them extension pointers; 21 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugins/litclaude/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugins/litclaude/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugins/litclaude/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [plugins/litclaude/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugins/litclaude/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugins/litclaude/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugins/litclaude/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugins/litclaude/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugins/litclaude/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugins/litclaude/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugins/litclaude/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugins/litclaude/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugins/litclaude/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugins/litclaude/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugins/litclaude/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugins/litclaude/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugins/litclaude/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [plugins/litclaude/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugins/litclaude/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugins/litclaude/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugins/litclaude/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugins/litclaude/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugins/litclaude/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugins/litclaude/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugins/litclaude/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugins/litclaude/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugins/litclaude/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugins/litclaude/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugins/litclaude/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [plugins/litclaude/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugins/litclaude/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugins/litclaude/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugins/litclaude/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugins/litclaude/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugins/litclaude/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugins/litclaude/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugins/litclaude/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugins/litclaude/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugins/litclaude/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugins/litclaude/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugins/litclaude/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugins/litclaude/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugins/litclaude/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/skills/wikify/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [plugins/litclaude/vendor/autoconference/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/analyze/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/analyze/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/autoconference/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/debate/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/debate/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/plan/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/plan/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/resume/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/resume/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/ship/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/ship/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoconference/skills/survey/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoconference/skills/survey/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/autoresearch/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/debug/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/debug/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/fix/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/fix/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/learn/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/learn/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/plan/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/plan/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/predict/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/predict/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/reason/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/reason/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/scenario/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/scenario/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/security/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/security/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/autoresearch/skills/ship/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/autoresearch/skills/ship/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/handoff/SKILL.md) — vendor-reference
- [plugins/litclaude/vendor/llm-wikify/SKILL.md](https://github.com/wjgoarxiv/litclaude/blob/d086f07037b1fa757e3be5ebe35843336457fc74/plugins/litclaude/vendor/llm-wikify/SKILL.md) — vendor-reference

### Hermes Agent — 1.1.3

42 native entries, 10 of them extension pointers; 23 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-init/SKILL.md) |
| `lit-plan` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/refactor/SKILL.md) |
| `review-work` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/review-work/SKILL.md) |
| `rules` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/rules/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/rules/SKILL.md) |
| `start-work` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [packages/lithermes-installer/assets/lithermes-plugin/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/analyze/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/analyze/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/core/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/core/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/debate/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/debate/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/plan/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/plan/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/resume/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/resume/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/ship/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/ship/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/survey/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoconference/modes/survey/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/core/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/core/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/debug/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/debug/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/fix/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/fix/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/learn/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/learn/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/plan/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/plan/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/predict/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/predict/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/reason/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/reason/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/scenario/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/scenario/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/security/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/security/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/ship/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/autoresearch/modes/ship/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/ingest/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/ingest/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/init/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/init/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/lint/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/lint/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/query/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/query/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/save/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/skills/wikify/modes/save/SKILL.md) — nested-mode
- [packages/lithermes-installer/assets/lithermes-plugin/vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/lithermes/blob/86edf894060cb17a31ea895e459a788a13ec9ba6/packages/lithermes-installer/assets/lithermes-plugin/vendor/handoff/SKILL.md) — vendor-reference

### Codex CLI — 1.1.2

48 native entries, 10 of them extension pointers; 2 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugins/litcodex/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugins/litcodex/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugins/litcodex/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/browser-drive/SKILL.md) |
| `coding-session-audit` | Native product | [plugins/litcodex/skills/coding-session-audit/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/coding-session-audit/SKILL.md) |
| `comment-checker` | Native product | [plugins/litcodex/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugins/litcodex/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugins/litcodex/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugins/litcodex/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugins/litcodex/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugins/litcodex/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugins/litcodex/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugins/litcodex/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugins/litcodex/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugins/litcodex/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugins/litcodex/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugins/litcodex/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugins/litcodex/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugins/litcodex/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-docx/SKILL.md) |
| `lit-fetch` | Native product | [plugins/litcodex/skills/lit-fetch/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-fetch/SKILL.md) |
| `lit-handoff` | Native product | [plugins/litcodex/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugins/litcodex/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugins/litcodex/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugins/litcodex/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugins/litcodex/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugins/litcodex/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugins/litcodex/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugins/litcodex/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugins/litcodex/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugins/litcodex/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugins/litcodex/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugins/litcodex/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lit-xlsx/SKILL.md) |
| `litcodex-contribute-bug-fix` | Native product | [plugins/litcodex/skills/litcodex-contribute-bug-fix/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/litcodex-contribute-bug-fix/SKILL.md) |
| `litcodex-doctor` | Native product | [plugins/litcodex/skills/litcodex-doctor/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/litcodex-doctor/SKILL.md) |
| `litcodex-report-bug` | Native product | [plugins/litcodex/skills/litcodex-report-bug/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/litcodex-report-bug/SKILL.md) |
| `litgoal` | Native product | [plugins/litcodex/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugins/litcodex/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugins/litcodex/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugins/litcodex/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugins/litcodex/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugins/litcodex/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugins/litcodex/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugins/litcodex/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugins/litcodex/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugins/litcodex/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugins/litcodex/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugins/litcodex/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugins/litcodex/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugins/litcodex/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/skills/wikify/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [packages/litcodex-ai/src/install/test-fixtures/legacy-lit-korean/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/packages/litcodex-ai/src/install/test-fixtures/legacy-lit-korean/SKILL.md) — test-fixture
- [plugins/litcodex/vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/litcodex/blob/503309c33526020514eab2c9a2a8a1cf32c9b4b6/plugins/litcodex/vendor/handoff/SKILL.md) — vendor-reference

### OpenCode — 1.1.3

51 native entries, 10 of them extension pointers; 2 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `agent-roster` | Native product | [skills/agent-roster/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/agent-roster/SKILL.md) |
| `autoconference` | Native product | [skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/deep-interview/SKILL.md) |
| `doctor-installer` | Native product | [skills/doctor-installer/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/doctor-installer/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-docx/SKILL.md) |
| `lit-fetch` | Native product | [skills/lit-fetch/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-fetch/SKILL.md) |
| `lit-handoff` | Native product | [skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-init/SKILL.md) |
| `lit-plan` | Native product | [skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/lsp/SKILL.md) |
| `native-goal-verdict` | Native product | [skills/native-goal-verdict/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/native-goal-verdict/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/refactor/SKILL.md) |
| `reference-benchmark-claims` | Native product | [skills/reference-benchmark-claims/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/reference-benchmark-claims/SKILL.md) |
| `release-guardrails` | Native product | [skills/release-guardrails/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/release-guardrails/SKILL.md) |
| `review-work` | Native product | [skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/review-work/SKILL.md) |
| `rules` | Native product | [skills/rules/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/rules/SKILL.md) |
| `search-workflow-ideas` | Native product | [skills/search-workflow-ideas/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/search-workflow-ideas/SKILL.md) |
| `start-work` | Native product | [skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/structural-search/SKILL.md) |
| `tool-guards` | Native product | [skills/tool-guards/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/tool-guards/SKILL.md) |
| `ultra-brainstorm` | Native product | [skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/wikify/SKILL.md) |
| `workflow-loop` | Native product | [skills/workflow-loop/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/skills/workflow-loop/SKILL.md) |

Supporting documents, preserved as inventory rather than independent routes:

- [test/fixtures/retired-lit-korean/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/test/fixtures/retired-lit-korean/SKILL.md) — test-fixture
- [vendor/handoff/SKILL.md](https://github.com/wjgoarxiv/litopencode/blob/1b8e260a01020c3d94215059393e9432908eb7ec/vendor/handoff/SKILL.md) — vendor-reference

### Grok Build — 1.1.2

43 native entries, 10 of them extension pointers; 0 supporting skill documents.

The `lit-humanizer` row is the standalone export described above, copied from this same public release commit.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [.grok/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [.grok/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [.grok/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [.grok/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [.grok/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [.grok/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [.grok/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [.grok/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [.grok/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [.grok/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [.grok/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [.grok/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [.grok/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [.grok/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [.grok/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [.grok/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [.grok/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [.grok/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [.grok/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Standalone Grok | [.grok/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [.grok/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-init/SKILL.md) |
| `lit-plan` | Native product | [.grok/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [.grok/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [.grok/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [.grok/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [.grok/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [.grok/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [.grok/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [.grok/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/litgoal/SKILL.md) |
| `litgrok` | Native product | [.grok/skills/litgrok/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/litgrok/SKILL.md) |
| `litresearch` | Native product | [.grok/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [.grok/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [.grok/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [.grok/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [.grok/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [.grok/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/refactor/SKILL.md) |
| `review-work` | Native product | [.grok/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/review-work/SKILL.md) |
| `rules` | Native product | [.grok/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/rules/SKILL.md) |
| `start-work` | Native product | [.grok/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [.grok/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [.grok/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [.grok/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [.grok/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litgrok/blob/11d2288c8d5f376a41ed4aafc7d66cdc6614668a/.grok/skills/wikify/SKILL.md) |

### Muse Code — 1.1.2

43 native entries, 10 of them extension pointers; 0 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugin/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugin/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugin/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [plugin/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugin/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugin/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugin/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugin/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugin/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugin/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugin/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugin/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugin/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugin/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugin/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugin/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugin/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [plugin/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugin/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugin/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugin/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugin/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugin/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugin/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugin/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugin/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugin/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugin/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugin/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [plugin/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugin/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugin/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugin/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugin/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugin/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugin/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugin/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugin/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugin/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugin/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugin/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugin/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugin/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litmuse/blob/618d0a3ed09885e9261d64bd24d95b91be088f2a/plugin/skills/wikify/SKILL.md) |

### Antigravity CLI (agy) — 1.1.2

43 native entries, 10 of them extension pointers; 0 supporting skill documents.

| Skill | Distribution | Source path |
|---|---|---|
| `autoconference` | Native product | [plugin/skills/autoconference/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/autoconference/SKILL.md) |
| `autoresearch` | Native product | [plugin/skills/autoresearch/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/autoresearch/SKILL.md) |
| `browser-drive` | Native product | [plugin/skills/browser-drive/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/browser-drive/SKILL.md) |
| `comment-checker` | Native product | [plugin/skills/comment-checker/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/comment-checker/SKILL.md) |
| `debugging` | Native product | [plugin/skills/debugging/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/debugging/SKILL.md) |
| `deep-interview` | Native product | [plugin/skills/deep-interview/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/deep-interview/SKILL.md) |
| `frontend-ui-ux` | Pointer to the `design` extension | [plugin/skills/frontend-ui-ux/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/frontend-ui-ux/SKILL.md) |
| `lit-adhd` | Native product | [plugin/skills/lit-adhd/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-adhd/SKILL.md) |
| `lit-brainstorm` | Native product | [plugin/skills/lit-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-brainstorm/SKILL.md) |
| `lit-burnoff-file` | Native product | [plugin/skills/lit-burnoff-file/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-burnoff-file/SKILL.md) |
| `lit-burnoff` | Native product | [plugin/skills/lit-burnoff/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-burnoff/SKILL.md) |
| `lit-code` | Native product | [plugin/skills/lit-code/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-code/SKILL.md) |
| `lit-commit` | Native product | [plugin/skills/lit-commit/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-commit/SKILL.md) |
| `lit-comprehend` | Native product | [plugin/skills/lit-comprehend/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-comprehend/SKILL.md) |
| `lit-crucible` | Native product | [plugin/skills/lit-crucible/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-crucible/SKILL.md) |
| `lit-diagram-drawer` | Pointer to the `figures` extension | [plugin/skills/lit-diagram-drawer/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-diagram-drawer/SKILL.md) |
| `lit-docx` | Pointer to the `documents` extension | [plugin/skills/lit-docx/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-docx/SKILL.md) |
| `lit-handoff` | Native product | [plugin/skills/lit-handoff/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-handoff/SKILL.md) |
| `lit-hijack` | Native product | [plugin/skills/lit-hijack/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-hijack/SKILL.md) |
| `lit-humanizer` | Native product | [plugin/skills/lit-humanizer/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-humanizer/SKILL.md) |
| `lit-init` | Native product | [plugin/skills/lit-init/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-init/SKILL.md) |
| `lit-loop` | Native product | [plugin/skills/lit-loop/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-loop/SKILL.md) |
| `lit-plan` | Native product | [plugin/skills/lit-plan/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-plan/SKILL.md) |
| `lit-pptx` | Pointer to the `decks` extension | [plugin/skills/lit-pptx/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-pptx/SKILL.md) |
| `lit-schematic` | Pointer to the `figures` extension | [plugin/skills/lit-schematic/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-schematic/SKILL.md) |
| `lit-scientific-visualization` | Pointer to the `figures` extension | [plugin/skills/lit-scientific-visualization/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-scientific-visualization/SKILL.md) |
| `lit-team` | Native product | [plugin/skills/lit-team/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-team/SKILL.md) |
| `lit-typographic-motion` | Pointer to the `video-covers` extension | [plugin/skills/lit-typographic-motion/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-typographic-motion/SKILL.md) |
| `lit-xlsx` | Pointer to the `sheets` extension | [plugin/skills/lit-xlsx/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lit-xlsx/SKILL.md) |
| `litgoal` | Native product | [plugin/skills/litgoal/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/litgoal/SKILL.md) |
| `litresearch` | Native product | [plugin/skills/litresearch/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/litresearch/SKILL.md) |
| `litwork` | Native product | [plugin/skills/litwork/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/litwork/SKILL.md) |
| `lsp-setup` | Native product | [plugin/skills/lsp-setup/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lsp-setup/SKILL.md) |
| `lsp` | Native product | [plugin/skills/lsp/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/lsp/SKILL.md) |
| `readme-studio` | Pointer to the `video-covers` extension | [plugin/skills/readme-studio/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/readme-studio/SKILL.md) |
| `refactor` | Native product | [plugin/skills/refactor/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/refactor/SKILL.md) |
| `review-work` | Native product | [plugin/skills/review-work/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/review-work/SKILL.md) |
| `rules` | Native product | [plugin/skills/rules/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/rules/SKILL.md) |
| `start-work` | Native product | [plugin/skills/start-work/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/start-work/SKILL.md) |
| `structural-search` | Native product | [plugin/skills/structural-search/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/structural-search/SKILL.md) |
| `ultra-brainstorm` | Native product | [plugin/skills/ultra-brainstorm/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/ultra-brainstorm/SKILL.md) |
| `visual-qa` | Pointer to the `design` extension | [plugin/skills/visual-qa/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/visual-qa/SKILL.md) |
| `wikify` | Native product | [plugin/skills/wikify/SKILL.md](https://github.com/wjgoarxiv/litgravity/blob/2557a708deeb612e32f8cb38b52f8f8562a7d75a/plugin/skills/wikify/SKILL.md) |
