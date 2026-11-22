# Release status

All seven independent products are released. On 2026-11-22, each version below was the npm `latest` of its `@litfamily` package, and each source commit below is the public `main` commit its tarball was packed from (the `gitHead` npm records for it); every catalogued SKILL.md that a published tarball ships matches that commit byte for byte. The seven were published between 2026-11-20 16:56 UTC and 2026-11-21 07:46 UTC, all on 2026-11-21 in Korea time, so this page calls them the 2026-11-21 releases. LitMuse and LitGravity have shipped patch releases since their 0.1.0 first releases. All seven versions were published with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.0.59 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-11-21 |
| LitHermes | 1.0.44 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-11-20 |
| LitCodex | 1.0.44 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-11-20 |
| LitOpenCode | 1.0.48 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-11-20 |
| LitGrok | 1.0.39 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-11-20 |
| LitMuse | 0.1.16 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-11-20 |
| LitGravity | 0.1.13 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-11-20 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.0.59 | published | `df7ded37cfc415aa9728bff005abb12ea1d4b5e9` |
| LitHermes | 1.0.44 | published | `1df0dc856628fef9212e116d3f220ab79f681638` |
| LitCodex | 1.0.44 | published | `d04f22f3beb595f85c7c53ce72493fcdd920eff3` |
| LitOpenCode | 1.0.48 | published | `1f2e341ac8ee2c21cea118dbd0f14b0bd4aa5351` |
| LitGrok | 1.0.39 | published | `070b91b00a96ab17b5c67661c78c1db77bc06c4b` |
| LitMuse | 0.1.16 | published | `4b7c6ba133f085f4ac997323f9a9181e534a7204` |
| LitGravity | 0.1.13 | published | `a52fa3b9d4eaa88178637b9d19c41d52c1d0fd38` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
