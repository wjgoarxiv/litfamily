# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-22, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-22 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.11, LitHermes as 1.1.14, LitCodex as 1.1.14, LitOpenCode as 1.1.15, LitGrok as 1.1.12, and LitMuse and LitGravity as 1.1.13.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.11 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-22 |
| LitHermes | 1.1.14 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-22 |
| LitCodex | 1.1.14 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-22 |
| LitOpenCode | 1.1.15 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-22 |
| LitGrok | 1.1.12 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-22 |
| LitMuse | 1.1.13 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-22 |
| LitGravity | 1.1.13 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-22 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.11 | published | `ec4f2d4c7fdcef73b258cd7737dcaec6ed76170f` |
| LitHermes | 1.1.14 | published | `96ceeae0088a2b5b3255c78b4595b5f4fcbebdfe` |
| LitCodex | 1.1.14 | published | `dfba09146449b760e3c098c338042df718592c6c` |
| LitOpenCode | 1.1.15 | published | `ceb8c2a2724aa1b1650d49b5208ee55e59107d56` |
| LitGrok | 1.1.12 | published | `c709e03fe746607028a5c8a6bc5608d23b022216` |
| LitMuse | 1.1.13 | published | `c62fdfbf6b306cd911df87e65408021248f78374` |
| LitGravity | 1.1.13 | published | `b2879ab819a52f21e5b82a65b761c10a6a20bf39` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
