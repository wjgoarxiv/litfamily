# Release status

All eight independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2027-01-01, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. All eight were published on 2027-01-01 with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.28, LitHermes as 1.1.29, LitCodex as 1.1.32, LitOpenCode as 1.1.27, LitGrok as 1.1.27, LitMuse as 1.1.26, LitGravity as 1.1.30, and LitPi as 0.1.11.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.28 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2027-01-01 |
| LitHermes | 1.1.29 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2027-01-01 |
| LitCodex | 1.1.32 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2027-01-01 |
| LitOpenCode | 1.1.27 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2027-01-01 |
| LitGrok | 1.1.27 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2027-01-01 |
| LitMuse | 1.1.26 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2027-01-01 |
| LitGravity | 1.1.30 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2027-01-01 |
| LitPi | 0.1.11 | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | pi, oh-my-pi | 2027-01-01 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.28 | published | `4d7aa96b72f5d79f54cd32263d65d61f51400787` |
| LitHermes | 1.1.29 | published | `76042a517d6d90f63bdb5fd5437009976b2389d0` |
| LitCodex | 1.1.32 | published | `b91981f5ab01537298425241b4bc23aecf6429e3` |
| LitOpenCode | 1.1.27 | published | `9879695718a911c911329250e6ddecb62b941754` |
| LitGrok | 1.1.27 | published | `c0ca1660772822a94428e47a08319b1e78f0e65c` |
| LitMuse | 1.1.26 | published | `4c263a072f85854797c2628987690f45856ea3a9` |
| LitGravity | 1.1.30 | published | `ddd4d8352262ad17b8a59dd5a9b0dbef7ee3e6a1` |
| LitPi | 0.1.11 | published | `71e709f478fff37d14a390775075b44fd2e62c5a` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity). LitPi is an add-on for pi and oh-my-pi and is not made or endorsed by their makers.

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
