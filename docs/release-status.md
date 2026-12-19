# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-19, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-19 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.4, LitHermes as 1.1.6, LitCodex and LitOpenCode as 1.1.7 and the other three as 1.1.5.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.4 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-19 |
| LitHermes | 1.1.6 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-19 |
| LitCodex | 1.1.7 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-19 |
| LitOpenCode | 1.1.7 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-19 |
| LitGrok | 1.1.5 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-19 |
| LitMuse | 1.1.5 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-19 |
| LitGravity | 1.1.5 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-19 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.4 | published | `87880858602be14e9f92e44d47c2c65667527ecf` |
| LitHermes | 1.1.6 | published | `d28d4b2ebb88e677417f4221c96e026b1e242468` |
| LitCodex | 1.1.7 | published | `e44a4ef591e3204f460138baa83ee0f66504fa37` |
| LitOpenCode | 1.1.7 | published | `4cf7c768848750916efdf7a1e76186a0dc82af12` |
| LitGrok | 1.1.5 | published | `c6bae5232ca672eedc4f164d823b108b08762a2a` |
| LitMuse | 1.1.5 | published | `8bc402f6e4af8a4487210756d1fd1309589a766c` |
| LitGravity | 1.1.5 | published | `82e72bb0390255a129bc49b6873846ffcea55831` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
