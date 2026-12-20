# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-20, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-20 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.5, LitHermes as 1.1.8, LitCodex and LitOpenCode as 1.1.9 and the other three as 1.1.7.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.5 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-20 |
| LitHermes | 1.1.8 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-20 |
| LitCodex | 1.1.9 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-20 |
| LitOpenCode | 1.1.9 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-20 |
| LitGrok | 1.1.7 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-20 |
| LitMuse | 1.1.7 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-20 |
| LitGravity | 1.1.7 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-20 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.5 | published | `bafb1a5d113794025621fe1a8c5a4be389112ea9` |
| LitHermes | 1.1.8 | published | `d4f3931673d0249816f76829b0693aff24b6d493` |
| LitCodex | 1.1.9 | published | `ed6be87cf4285ffab0d2888b2728e198528c828a` |
| LitOpenCode | 1.1.9 | published | `cf0c9c90aa9d95493c68fd6bbac5a38cad688a88` |
| LitGrok | 1.1.7 | published | `c5af84038059bb37a9864a9f59532c5567a27c91` |
| LitMuse | 1.1.7 | published | `b81d6296d8ca5534699a8aaa14144227a69a8d18` |
| LitGravity | 1.1.7 | published | `fb7b57d8f742b61fbe35f041eaecb4b5ed72a66a` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
