# Release status

All seven independent products are released. On 2026-12-04, each version below was the npm `latest` of its `@litfamily` package, and each source commit below is the public `main` commit its tarball was packed from (the `gitHead` npm records for it); every catalogued SKILL.md that a published tarball ships matches that commit byte for byte. The seven were published on 2026-12-04 (round 6). All seven versions were published with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.0.80 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-04 |
| LitHermes | 1.0.59 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-04 |
| LitCodex | 1.0.60 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-04 |
| LitOpenCode | 1.0.67 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-04 |
| LitGrok | 1.0.55 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-04 |
| LitMuse | 0.1.29 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-04 |
| LitGravity | 0.1.28 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-04 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.0.80 | published | `4974fba9e4a1b851e5e836950173b1b91f589c3f` |
| LitHermes | 1.0.59 | published | `2af65e033113655315a7f39238ed9dc2c4103614` |
| LitCodex | 1.0.60 | published | `202bd4d9390bffabc5eb3820126d8a0379409191` |
| LitOpenCode | 1.0.67 | published | `c51d1ce6ba0880bd2e15e233329bc5a8b155d390` |
| LitGrok | 1.0.55 | published | `ba5003abc94e46f717c78b36ccbc441d12002884` |
| LitMuse | 0.1.29 | published | `607ebfabb1b316335a031f6f3e7a7fb4be67f5cb` |
| LitGravity | 0.1.28 | published | `15194d8e77e08ec319590a69e8b6726ee00da654` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
