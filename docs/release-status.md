# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-22, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-22 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.10, LitHermes as 1.1.13, LitCodex and LitOpenCode as 1.1.14 and the other three as 1.1.12.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.10 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-22 |
| LitHermes | 1.1.13 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-22 |
| LitCodex | 1.1.14 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-22 |
| LitOpenCode | 1.1.14 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-22 |
| LitGrok | 1.1.12 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-22 |
| LitMuse | 1.1.12 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-22 |
| LitGravity | 1.1.12 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-22 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.10 | published | `ea2206fcdfba52bfcee3e00cd8c51e5ec74a6d29` |
| LitHermes | 1.1.13 | published | `a0f331102192632c5708bd923c51899b16e1b766` |
| LitCodex | 1.1.14 | published | `dfba09146449b760e3c098c338042df718592c6c` |
| LitOpenCode | 1.1.14 | published | `badc4eb9c1ee5ceff5d41fb179288ede45b0d011` |
| LitGrok | 1.1.12 | published | `c709e03fe746607028a5c8a6bc5608d23b022216` |
| LitMuse | 1.1.12 | published | `77cee29df35e1172763705a3d17ff96eb91a4cd5` |
| LitGravity | 1.1.12 | published | `bab21b7f4592bf135ea96ee6f2ee643094ffb6fa` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
