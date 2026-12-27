# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-27, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-27 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.18, LitHermes as 1.1.21, LitCodex as 1.1.21, LitOpenCode as 1.1.22, LitGrok as 1.1.19, and LitMuse and LitGravity as 1.1.20.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.18 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-27 |
| LitHermes | 1.1.21 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-27 |
| LitCodex | 1.1.21 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-27 |
| LitOpenCode | 1.1.22 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-27 |
| LitGrok | 1.1.19 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-27 |
| LitMuse | 1.1.20 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-27 |
| LitGravity | 1.1.20 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-27 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.18 | published | `e8cc68a23bf326211c4fb987bb5c2acad9ac835c` |
| LitHermes | 1.1.21 | published | `3b5fb71c97a7d1998c4365a7ae52ac97af54d3bc` |
| LitCodex | 1.1.21 | published | `daf11eaa3c57cbc7081d1c535dd79c4dad176d16` |
| LitOpenCode | 1.1.22 | published | `492ef24d844701bc7e8e64be602e0dab0a100bd2` |
| LitGrok | 1.1.19 | published | `0cb7ba62633e516edf44264fa93acf4003d7228d` |
| LitMuse | 1.1.20 | published | `a6e7be1da7d2aed340da56e11a373be4d0c4c9ad` |
| LitGravity | 1.1.20 | published | `e42c7f922f4c7f5a8df6ad1d7c9951d30bd2efc8` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
