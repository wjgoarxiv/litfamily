# Release status

All eight independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-30, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. LitOpenCode was published on 2026-12-28 and the other seven products on 2026-12-30, all with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.22, LitHermes as 1.1.25, LitCodex as 1.1.24, LitOpenCode as 1.1.24, LitGrok as 1.1.22, LitMuse and LitGravity as 1.1.23, and LitPi as 0.1.6.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.22 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-30 |
| LitHermes | 1.1.25 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-30 |
| LitCodex | 1.1.24 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-30 |
| LitOpenCode | 1.1.24 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-28 |
| LitGrok | 1.1.22 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-30 |
| LitMuse | 1.1.23 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-30 |
| LitGravity | 1.1.23 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-30 |
| LitPi | 0.1.6 | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | pi, oh-my-pi | 2026-12-30 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.22 | published | `9fb68534a0677cbdb98e569fa9aca12068bddc25` |
| LitHermes | 1.1.25 | published | `5bba1d7ffd83ceff8c6d5122771ecf737602c8c7` |
| LitCodex | 1.1.24 | published | `fcca4e70e45c9b38178c686818bb5518b18badc4` |
| LitOpenCode | 1.1.24 | published | `d3fd153142bd33ffe6a11bc18519b296428502a6` |
| LitGrok | 1.1.22 | published | `e56e6211b7562289892bbc0448885af3e3018e6f` |
| LitMuse | 1.1.23 | published | `bfdf4b934c4af24129c079bff9863497fc8c7952` |
| LitGravity | 1.1.23 | published | `fc547318632f0ca7f937ee78fc7a846590874e1d` |
| LitPi | 0.1.6 | published | `4ea3616f0ee17dc40729ec2b359d45e9621476be` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity). LitPi is an add-on for pi and oh-my-pi and is not made or endorsed by their makers.

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
