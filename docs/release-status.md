# Release status

All eight independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-30, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. LitOpenCode was published on 2026-12-28 and the other seven products on 2026-12-30, all with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.23, LitHermes as 1.1.25, LitCodex as 1.1.25, LitOpenCode as 1.1.24, LitGrok as 1.1.23, LitMuse as 1.1.23, LitGravity as 1.1.24, and LitPi as 0.1.7.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.23 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-30 |
| LitHermes | 1.1.25 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-30 |
| LitCodex | 1.1.25 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-30 |
| LitOpenCode | 1.1.24 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-28 |
| LitGrok | 1.1.23 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-30 |
| LitMuse | 1.1.23 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-30 |
| LitGravity | 1.1.24 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-30 |
| LitPi | 0.1.7 | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | pi, oh-my-pi | 2026-12-30 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.23 | published | `37ec82f0477adc415a1dc83b09761df02e0d2ee9` |
| LitHermes | 1.1.25 | published | `5bba1d7ffd83ceff8c6d5122771ecf737602c8c7` |
| LitCodex | 1.1.25 | published | `415014ab29ce9266b26303b0011afd4c0f47750d` |
| LitOpenCode | 1.1.24 | published | `d3fd153142bd33ffe6a11bc18519b296428502a6` |
| LitGrok | 1.1.23 | published | `400baf35c0c695e116fd52ce2299dce74ebe52a3` |
| LitMuse | 1.1.23 | published | `bfdf4b934c4af24129c079bff9863497fc8c7952` |
| LitGravity | 1.1.24 | published | `84d773f0dd5c3bf3f71daca83d995215a006396d` |
| LitPi | 0.1.7 | published | `5293d9e0e8dc862eade2c2d4daca6000aa1c7ccb` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity). LitPi is an add-on for pi and oh-my-pi and is not made or endorsed by their makers.

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
