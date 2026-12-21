# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-21, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-21 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.9, LitHermes as 1.1.12, LitCodex and LitOpenCode as 1.1.13 and the other three as 1.1.11.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.9 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-21 |
| LitHermes | 1.1.12 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-21 |
| LitCodex | 1.1.13 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-21 |
| LitOpenCode | 1.1.13 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-21 |
| LitGrok | 1.1.11 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-21 |
| LitMuse | 1.1.11 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-21 |
| LitGravity | 1.1.11 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-21 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.9 | published | `5ffb85d59e208eaa36a64e501767738d9994171d` |
| LitHermes | 1.1.12 | published | `595c8b51f7325f023d74bba8209e0f12269f2116` |
| LitCodex | 1.1.13 | published | `e5a991db871de6968a7a52090453a27a77816cb8` |
| LitOpenCode | 1.1.13 | published | `853b3bb37a960914000dc49922a0dad518fbf939` |
| LitGrok | 1.1.11 | published | `3ffffae9f7fe7f01fc9c88af1167639b1daf589a` |
| LitMuse | 1.1.11 | published | `22ab559c8f8a5640d9d4ea87530ca5c53c8aeb4a` |
| LitGravity | 1.1.11 | published | `88baede38d0954f6efb5c097224246fb53d2822b` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
