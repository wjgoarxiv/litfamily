# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-23, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-23 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.13, LitHermes as 1.1.16, LitCodex as 1.1.16, LitOpenCode as 1.1.17, LitGrok as 1.1.14, and LitMuse and LitGravity as 1.1.15.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.13 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-23 |
| LitHermes | 1.1.16 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-23 |
| LitCodex | 1.1.16 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-23 |
| LitOpenCode | 1.1.17 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-23 |
| LitGrok | 1.1.14 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-23 |
| LitMuse | 1.1.15 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-23 |
| LitGravity | 1.1.15 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-23 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.13 | published | `8d3d386702720ae2d9d4250830bd10af37b15fca` |
| LitHermes | 1.1.16 | published | `11ee51078f82d2d304542c0f98765cfba4fde2e5` |
| LitCodex | 1.1.16 | published | `975ee256687b2835a4775cb3241c60684429f0b1` |
| LitOpenCode | 1.1.17 | published | `e9bd7fee8eafeea4a0c629e849219457c8f237a4` |
| LitGrok | 1.1.14 | published | `96117af5260273ed2e6ea822a02b304c1092476a` |
| LitMuse | 1.1.15 | published | `4865e253f3c2736356880202612d54e4ba59a905` |
| LitGravity | 1.1.15 | published | `43cd0414f0bf5a7d93fcd0aefe2636f7757c85a0` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
