# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-20, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-20 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.6, LitHermes as 1.1.9, LitCodex and LitOpenCode as 1.1.10 and the other three as 1.1.8.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.6 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-20 |
| LitHermes | 1.1.9 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-20 |
| LitCodex | 1.1.10 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-20 |
| LitOpenCode | 1.1.10 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-20 |
| LitGrok | 1.1.8 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-20 |
| LitMuse | 1.1.8 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-20 |
| LitGravity | 1.1.8 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-20 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.6 | published | `e83a7e074606753cb5a5bec584335de3283ec9ea` |
| LitHermes | 1.1.9 | published | `694522d3a29f0305233ef1319882d3dd93a0da31` |
| LitCodex | 1.1.10 | published | `1b9be69286342ef79338fd517e9812654a3648d3` |
| LitOpenCode | 1.1.10 | published | `7f0d288a8955878416527e711fbf79a4fef75f61` |
| LitGrok | 1.1.8 | published | `aeca5940774aa8139b9d7acde2cf91cc21800d2d` |
| LitMuse | 1.1.8 | published | `44fc82505140043fddca42dc2a7f4e409ab5da80` |
| LitGravity | 1.1.8 | published | `163971dcce4be910569cecec3a68090ac5c47827` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
