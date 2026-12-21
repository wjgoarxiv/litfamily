# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-21, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-21 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.8, LitHermes as 1.1.11, LitCodex and LitOpenCode as 1.1.12 and the other three as 1.1.10.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.8 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-21 |
| LitHermes | 1.1.11 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-21 |
| LitCodex | 1.1.12 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-21 |
| LitOpenCode | 1.1.12 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-21 |
| LitGrok | 1.1.10 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-21 |
| LitMuse | 1.1.10 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-21 |
| LitGravity | 1.1.10 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-21 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.8 | published | `f9e5b06162f35344fc9e5683a103a4b14d0953ae` |
| LitHermes | 1.1.11 | published | `b5e0e975dff3af04489111fea65b42819f034775` |
| LitCodex | 1.1.12 | published | `d774ad6b67d23aee8bba5307d3364e152fd71c37` |
| LitOpenCode | 1.1.12 | published | `ba31fddd5d714c629e14086ae2d4a313d5f7bcc1` |
| LitGrok | 1.1.10 | published | `eb557a27b819b2d9e46cc19c8ce959b0ed50a677` |
| LitMuse | 1.1.10 | published | `f9c5ee865ded7efe4002fca8c3ba098d931c1d46` |
| LitGravity | 1.1.10 | published | `a9caf87e94d7b1ea7df2cd4bce3dcb98d5dea4a9` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
