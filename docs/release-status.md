# Release status

All eight independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2027-01-01, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All eight were published on 2027-01-01 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.27, LitHermes as 1.1.27, LitCodex as 1.1.31, LitOpenCode as 1.1.26, LitGrok as 1.1.25, LitMuse as 1.1.24, LitGravity as 1.1.28, and LitPi as 0.1.10.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.27 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2027-01-01 |
| LitHermes | 1.1.27 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2027-01-01 |
| LitCodex | 1.1.31 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2027-01-01 |
| LitOpenCode | 1.1.26 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2027-01-01 |
| LitGrok | 1.1.25 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2027-01-01 |
| LitMuse | 1.1.24 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2027-01-01 |
| LitGravity | 1.1.28 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2027-01-01 |
| LitPi | 0.1.10 | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | pi, oh-my-pi | 2027-01-01 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.27 | published | `881be64e26b069efa0f4be5df046ee95f232e6c7` |
| LitHermes | 1.1.27 | published | `136282d19218244d8c45007240bd034efad8b2c5` |
| LitCodex | 1.1.31 | published | `35fef9ea3dd586884219a5c2d5a84f803a758420` |
| LitOpenCode | 1.1.26 | published | `7d17a9334dda0400c470f4894c5cabc39c777bca` |
| LitGrok | 1.1.25 | published | `c8c1ac87e043360e68a08f281fbdae2dfb9c8de6` |
| LitMuse | 1.1.24 | published | `34f35877d7ad1ce9b6342b307f9ea10c8d32ce71` |
| LitGravity | 1.1.28 | published | `e39f47377caaee7791807d207f5fc5f0deb76d36` |
| LitPi | 0.1.10 | published | `e41e4d188f57d662ba51c25cdb10448170e6fa6f` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity). LitPi is an add-on for pi and oh-my-pi and is not made or endorsed by their makers.

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
