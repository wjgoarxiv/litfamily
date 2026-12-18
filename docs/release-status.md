# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-18, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-18 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.1, LitHermes, LitCodex and LitOpenCode as 1.1.3 and the other three as 1.1.2.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.1 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-18 |
| LitHermes | 1.1.3 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-18 |
| LitCodex | 1.1.3 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-18 |
| LitOpenCode | 1.1.3 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-18 |
| LitGrok | 1.1.2 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-18 |
| LitMuse | 1.1.2 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-18 |
| LitGravity | 1.1.2 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-18 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.1 | published | `d086f07037b1fa757e3be5ebe35843336457fc74` |
| LitHermes | 1.1.3 | published | `86edf894060cb17a31ea895e459a788a13ec9ba6` |
| LitCodex | 1.1.3 | published | `503309c33526020514eab2c9a2a8a1cf32c9b4b6` |
| LitOpenCode | 1.1.3 | published | `1b8e260a01020c3d94215059393e9432908eb7ec` |
| LitGrok | 1.1.2 | published | `11d2288c8d5f376a41ed4aafc7d66cdc6614668a` |
| LitMuse | 1.1.2 | published | `618d0a3ed09885e9261d64bd24d95b91be088f2a` |
| LitGravity | 1.1.2 | published | `2557a708deeb612e32f8cb38b52f8f8562a7d75a` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
