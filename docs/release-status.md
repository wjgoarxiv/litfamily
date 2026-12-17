# Release status

All seven independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2026-12-17, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All seven were published on 2026-12-17 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.0, LitHermes and LitOpenCode as 1.1.2 and the other four as 1.1.1.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.0 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2026-12-17 |
| LitHermes | 1.1.2 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2026-12-17 |
| LitCodex | 1.1.1 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2026-12-17 |
| LitOpenCode | 1.1.2 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2026-12-17 |
| LitGrok | 1.1.1 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2026-12-17 |
| LitMuse | 1.1.1 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2026-12-17 |
| LitGravity | 1.1.1 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2026-12-17 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.0 | published | `1132fdfcd9185f3ab6276abf3c4e065a9bfa6dc3` |
| LitHermes | 1.1.2 | published | `1d72df5c178711c51b832726ee14f6462a3c5821` |
| LitCodex | 1.1.1 | published | `7480ebfad003f1cfe960046439fbbeffe1f78906` |
| LitOpenCode | 1.1.2 | published | `e752b7fac532703424c850511bda3e85aa705053` |
| LitGrok | 1.1.1 | published | `8a99baab65567f0ed49662cd8683d2186454c9f7` |
| LitMuse | 1.1.1 | published | `ebd1cf61ce09216986eca6e300f4419151c2f505` |
| LitGravity | 1.1.1 | published | `bcb7a743f5eb896e9c6cb36b48f8b63f534262f1` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity).

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
