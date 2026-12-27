# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-27, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-27 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.17, LitHermes as 1.1.20, LitCodex as 1.1.20, LitOpenCode as 1.1.21, LitGrok as 1.1.18, and LitMuse and LitGravity as 1.1.19.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.17 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-27 |
| LitHermes | 1.1.20 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-27 |
| LitCodex | 1.1.20 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-27 |
| LitOpenCode | 1.1.21 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-27 |
| LitGrok | 1.1.18 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-27 |
| LitMuse | 1.1.19 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-27 |
| LitGravity | 1.1.19 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-27 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.17 | published | `5c30e1d358206aa9599797e7646874ed55f394cf` |
| LitHermes | 1.1.20 | published | `20fa27793e3370eb9e4c8a7fb410ff76207deec7` |
| LitCodex | 1.1.20 | published | `e19f1ab5be38795a9d58aa2137e90e1601abad9b` |
| LitOpenCode | 1.1.21 | published | `d6d435ebdf597224d86e5d317f4ea830ecd28c29` |
| LitGrok | 1.1.18 | published | `8d2e5fdb1d3b4e84e6036af629e2ee557fc3c77f` |
| LitMuse | 1.1.19 | published | `5ec14c19d5336dc33b06ba5b2e4afbf53fe2ae6e` |
| LitGravity | 1.1.19 | published | `fb33484204a93869da1ee77afe63868fbfac336a` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
