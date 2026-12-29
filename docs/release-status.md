# Release status

All eight independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-29 (LitClaude, LitHermes and LitPi) or 2026-12-28 (the other five), the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. LitClaude, LitHermes and LitPi were published on 2026-12-29 and the other five products on 2026-12-28, all with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.21, LitHermes as 1.1.24, LitCodex as 1.1.23, LitOpenCode as 1.1.24, LitGrok as 1.1.21, LitMuse and LitGravity as 1.1.22, and LitPi as 0.1.5.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.21 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-29 |
| LitHermes | 1.1.24 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-29 |
| LitCodex | 1.1.23 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-28 |
| LitOpenCode | 1.1.24 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-28 |
| LitGrok | 1.1.21 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-28 |
| LitMuse | 1.1.22 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-28 |
| LitGravity | 1.1.22 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-28 |
| LitPi | 0.1.5 | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | pi, oh-my-pi | 2026-12-29 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.21 | published | `fc5996dba867adc221812a94ed428ea22638a392` |
| LitHermes | 1.1.24 | published | `469e8ed7d805f46b357b2bedf27eba6d61c69824` |
| LitCodex | 1.1.23 | published | `1525cfe0776700ab256696d083f1c6ee33c15398` |
| LitOpenCode | 1.1.24 | published | `d3fd153142bd33ffe6a11bc18519b296428502a6` |
| LitGrok | 1.1.21 | published | `40fdf659a727b99b9e6f071199ad99a62dea3d29` |
| LitMuse | 1.1.22 | published | `a1339ce15cb2878ce5d7fe88542c119e40fa6160` |
| LitGravity | 1.1.22 | published | `96facd1dd9a62f23284d53556254336ff5710c66` |
| LitPi | 0.1.5 | published | `0ceb37c2ed7b7a2ed51efc8e9e43cb95eaae9d26` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity). LitPi is an add-on for pi and oh-my-pi and is not made or endorsed by their makers.

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
