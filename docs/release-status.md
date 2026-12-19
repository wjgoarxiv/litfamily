# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-19, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-19 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.3, LitHermes, LitCodex and LitOpenCode as 1.1.5 and the other three as 1.1.4.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.3 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-19 |
| LitHermes | 1.1.5 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-19 |
| LitCodex | 1.1.5 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-19 |
| LitOpenCode | 1.1.5 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-19 |
| LitGrok | 1.1.4 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-19 |
| LitMuse | 1.1.4 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-19 |
| LitGravity | 1.1.4 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-19 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.3 | published | `28376588c5ee209f3dc3fa018d7e3e5aff59537b` |
| LitHermes | 1.1.5 | published | `712873add3c067410534a05795e2e1abce7624a6` |
| LitCodex | 1.1.5 | published | `910142c6b05305e56a2fda5d79e90d21bd250093` |
| LitOpenCode | 1.1.5 | published | `080395f90dcb89804a834c4bdb3d890dcb99d8ea` |
| LitGrok | 1.1.4 | published | `25229df647d60c8725f017a229fd4bf697eba5c6` |
| LitMuse | 1.1.4 | published | `9e5a00212a618caec9cc9d929e391d8444e3a46d` |
| LitGravity | 1.1.4 | published | `bd3e4d513679aba9dac8e3d1cdf696e81caefde9` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
