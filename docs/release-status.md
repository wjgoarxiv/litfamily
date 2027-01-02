# Release status

All eight independent products are released. Each source commit below is the tagged public `main` commit of its version. For each of them, that version was the npm `latest` of its `@litfamily` package on 2027-01-02, the commit is the one its tarball was packed from (the `gitHead` npm records for it), and every catalogued SKILL.md that the published tarball ships matches that commit byte for byte. LitMuse and LitGravity were published on 2027-01-01 and the other six on 2027-01-02, all with npm provenance, so each tarball carries a signed attestation that links it to the source commit and workflow that built it: LitClaude as 1.1.29, LitHermes as 1.1.30, LitCodex as 1.1.33, LitOpenCode as 1.1.29, LitGrok as 1.1.29, LitMuse as 1.1.26, LitGravity as 1.1.30, and LitPi as 0.1.12.

| Product | Released version | npm package | Host | Published (UTC) |
|---|---|---|---|---|
| LitClaude | 1.1.29 | [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) | Claude Code | 2027-01-02 |
| LitHermes | 1.1.30 | [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) | Hermes Agent | 2027-01-02 |
| LitCodex | 1.1.33 | [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) | Codex CLI | 2027-01-02 |
| LitOpenCode | 1.1.29 | [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) | OpenCode | 2027-01-02 |
| LitGrok | 1.1.29 | [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) | Grok Build | 2027-01-02 |
| LitMuse | 1.1.26 | [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) | Muse Code | 2027-01-01 |
| LitGravity | 1.1.30 | [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity) | Antigravity CLI (agy) | 2027-01-01 |
| LitPi | 0.1.12 | [`@litfamily/litpi`](https://www.npmjs.com/package/@litfamily/litpi) | pi, oh-my-pi | 2027-01-02 |

## Final public source commits

The catalog, Claude marketplace and Grok skill export pin the final public release commits below. Each published one is the source of its npm package; the local gates validate files, links and hashes. Public installation acceptance requires its own fetch and host checks.

| Product | Version | State | Source commit |
|---|---|---|---|
| LitClaude | 1.1.29 | published | `67b5ee5870d80a62c39fd75ce66f066d39922e96` |
| LitHermes | 1.1.30 | published | `b05c53069776a3532b63d546dd6454d2b5d84fcd` |
| LitCodex | 1.1.33 | published | `13a04a9e315eed0dbda92af17df52363afbcc550` |
| LitOpenCode | 1.1.29 | published | `6495be2ddbe9fab3271d92380951476fef80d56a` |
| LitGrok | 1.1.29 | published | `416278d57e63c6be7dec2725e286786dc6da7b50` |
| LitMuse | 1.1.26 | published | `4c263a072f85854797c2628987690f45856ea3a9` |
| LitGravity | 1.1.30 | published | `ddd4d8352262ad17b8a59dd5a9b0dbef7ee3e6a1` |
| LitPi | 0.1.12 | published | `de5ec8adc2e9f0eaa076facc947ac5abeebaf9a6` |

LitMuse is an independent community project, not affiliated with Meta. LitGravity targets Antigravity CLI (`agy`) at [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity). LitPi is an add-on for pi and oh-my-pi and is not made or endorsed by their makers.

The [skill catalog](skills.md) retains host-specific installation boundaries. Artwork illustrates the workflow; host activation and real task completion require their own checks.
