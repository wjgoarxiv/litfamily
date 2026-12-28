# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-28, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-28 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.19, LitHermes as 1.1.22, LitCodex as 1.1.22, LitOpenCode as 1.1.23, LitGrok as 1.1.20, and LitMuse and LitGravity as 1.1.21.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.19 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-28 |
| LitHermes | 1.1.22 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-28 |
| LitCodex | 1.1.22 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-28 |
| LitOpenCode | 1.1.23 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-28 |
| LitGrok | 1.1.20 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-28 |
| LitMuse | 1.1.21 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-28 |
| LitGravity | 1.1.21 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-28 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.19 | published | `2379e1f6a6abb35a898c2bf59184fd3cae5d8363` |
| LitHermes | 1.1.22 | published | `10c97dc642059119fab49ac675e4bbbc51c94397` |
| LitCodex | 1.1.22 | published | `1f2471a0762c6a0b4ec01a3bb1e8ca3f6bd693ff` |
| LitOpenCode | 1.1.23 | published | `d515e587193e02c0f7121f19f0dcb246ffe4ef6b` |
| LitGrok | 1.1.20 | published | `b035d928b2e82a6427b7e9e5e4e1479ce0ab9336` |
| LitMuse | 1.1.21 | published | `1753d017beb8952e1db565022396712dc998d00b` |
| LitGravity | 1.1.21 | published | `68e7390cb31137fdc91a1a4673ba16f3a4488917` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
