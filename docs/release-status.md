# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-20, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-20 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.7, LitHermes as 1.1.10, LitCodex and LitOpenCode as 1.1.11 and the other three as 1.1.9.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.7 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-20 |
| LitHermes | 1.1.10 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-20 |
| LitCodex | 1.1.11 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-20 |
| LitOpenCode | 1.1.11 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-20 |
| LitGrok | 1.1.9 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-20 |
| LitMuse | 1.1.9 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-20 |
| LitGravity | 1.1.9 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-20 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.7 | published | `1b293502e9564b74c1a8cf09386a2172dca69bc1` |
| LitHermes | 1.1.10 | published | `510e5017e03afd62094cadbb449917c2d8c94d9e` |
| LitCodex | 1.1.11 | published | `842e4a8765bcf00a07b00477ac549cc4d38156cd` |
| LitOpenCode | 1.1.11 | published | `e2888e6b0897be441298a548d675830c07315e88` |
| LitGrok | 1.1.9 | published | `a0988807e5ab57d30ddb2c98ae00884e1415a11a` |
| LitMuse | 1.1.9 | published | `211ae70d0d727ebfbd2c8a474f595f277ffd8915` |
| LitGravity | 1.1.9 | published | `548319fa60fadcbe8a7a2baf5fb086d0ee4d6a74` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
