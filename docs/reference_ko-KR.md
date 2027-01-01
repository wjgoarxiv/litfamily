# LitFamily 참고 문서

제품을 고르고 첫 요청을 하는 방법은 [README](../README_ko-KR.md)에 있습니다. 나머지는 이 문서에 모았습니다. 제품 하나의 설정과 제약은 그 제품 페이지를 보세요. 영어 문서는 [English](reference.md)입니다.

- [제품 비교](#제품-비교)
- [설치 자세히](#설치-자세히)
- [제품별 입력 방법](#제품별-입력-방법)
- [전체 작업 흐름](#전체-작업-흐름)
- [처음 맡겨 볼 작업](#처음-맡겨-볼-작업)
- [긴 작업](#긴-작업)
- [힌트, 설치 안내, 노을 카드](#힌트-설치-안내-노을-카드)
- [화면](#화면)
- [확장 묶음으로 만든 파일](#확장-묶음으로-만든-파일)
- [제품은 어떻게 연결되나요?](#제품은-어떻게-연결되나요)
- [스킬과 마켓플레이스](#스킬과-마켓플레이스)
- [제품 표지](#제품-표지)
- [공식 패키지](#공식-패키지)
- [문제 해결](#문제-해결)
- [명예의 벽](#명예의-벽)

## 제품 비교

질문 하나에 표 하나입니다. 답 아래에는 어느 버전에서 확인했는지, 그 버전의 어느 줄인지(링크), 언제 확인했는지를 적었습니다. 다음 버전에서는 답이 달라질 수 있습니다.

### 무엇이 필요한가요?

모든 제품에 해당 에이전트와 Node.js(npm 포함)가 필요합니다. LitClaude는 Node.js 최소 버전을 밝히지 않습니다.

| 제품 | 답 |
| --- | --- |
| LitClaude | Node.js와 Claude Code<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/README.md?plain=1#L13) · 2027-01-01</sub> |
| LitCodex | Node.js 22 이상<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/README.md?plain=1#L16) · 2027-01-01</sub> |
| LitOpenCode | Node.js 18 이상, OpenCode 1.18.29 이상 또는 OpenCode 2<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/package.json#L29-L30) · 2027-01-01</sub> |
| LitHermes | Node.js 18 이상, Hermes Agent 0.21.3 이상<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/README.md?plain=1#L15) · 2027-01-01</sub> |
| LitGrok | Node.js 18 이상, Git 루트가 있는 프로젝트<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/package.json#L22) · 2027-01-01</sub> |
| LitMuse | Node.js 20 이상<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/README.md?plain=1#L13) · 2027-01-01</sub> |
| LitGravity | Node.js 20 이상<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/README.md?plain=1#L14) · 2027-01-01</sub> |
| LitPi | Node.js 22.19 이상, git, bash<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/README.md?plain=1#L14) · 2027-01-01</sub> |

### 설치한 다음에는 무엇을 하나요?

| 제품 | 답 |
| --- | --- |
| LitClaude | Claude Code를 종료했다가 다시 시작합니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/README.md?plain=1#L24) · 2027-01-01</sub> |
| LitCodex | Codex를 다시 시작하고 훅을 허용합니다. 그 전에는 `lit`을 입력해도 아무 일도 일어나지 않습니다<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/README.md?plain=1#L30-L31) · 2027-01-01</sub> |
| LitOpenCode | OpenCode를 다시 시작합니다. `lit-loop`로 열립니다<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/src/agents/registry.ts#L405) · 2027-01-01</sub> |
| LitHermes | Hermes CLI와 실행 중인 게이트웨이를 다시 시작합니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/README.md?plain=1#L23) · 2027-01-01</sub> |
| LitGrok | Git 루트에서 Grok Build를 다시 시작하고 `/hooks-trust`에서 훅을 허용합니다. 그 전에는 스킬만 쓸 수 있고 훅은 동작하지 않습니다<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/README.md?plain=1#L23-L30) · 2027-01-01</sub> |
| LitMuse | 설치 중에 Approvals를 물으면 `y`를 누릅니다. Enter는 "아니요"입니다. 그다음 Muse를 다시 시작합니다. 업데이트한 뒤에는 Muse가 에이전트를 다시 허용할지 묻습니다<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/README.md?plain=1#L20-L32) · 2027-01-01</sub> |
| LitGravity | 설치할지 물으면 `y`를 누릅니다. Enter는 "아니요"입니다. `agy`가 열려 있었다면 다시 시작합니다<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/lib/install.mjs#L184) · 2027-01-01</sub> |
| LitPi | 프로그램을 다시 시작하고 `lit doctor`를 입력합니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/README.md?plain=1#L25-L26) · 2027-01-01</sub> |

### 승인한 계획을 묻지 않고 실행하나요?

직접 시작한 작업을 두고 하는 이야기입니다. git이 없는 경우처럼 복사본을 먼저 만들 수 없으면, LitPi를 뺀 모든 제품은 위험한 단계마다 먼저 허락을 구합니다.

| 제품 | 답 |
| --- | --- |
| LitClaude | 네<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/plugins/litclaude/lib/start-work-zero-touch.mjs#L24-L31) · 2027-01-01</sub> |
| LitCodex | 네. 훅을 허용한 뒤부터입니다<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/plugins/litcodex/components/start-work-continuation/src/autonomy.ts#L20-L36) · 2027-01-01</sub> |
| LitOpenCode | 네<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/src/autopilot-zero-touch.ts#L23-L36) · 2027-01-01</sub> |
| LitHermes | 네. 한 차례 답이 끝날 때 작업이 멈추면 다음 메시지를 보낼 때 이어집니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/README.md?plain=1#L97) · 2027-01-01</sub> |
| LitGrok | 네. 훅을 허용한 뒤부터입니다<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/.grok/hooks/start-work-zero-touch.mjs#L30-L39) · 2027-01-01</sub> |
| LitMuse | 네. 훅을 허용한 뒤부터입니다<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/plugin/hooks/lib/zero-touch.mjs#L57-L59) · 2027-01-01</sub> |
| LitGravity | 네<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/plugin/hooks/lib/zero-touch.mjs#L26-L38) · 2027-01-01</sub> |
| LitPi | 네. 직접 정해야 하는 단계는 목록에서 기다리고, 나머지 줄은 계속 진행합니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/lib/workflow.mjs#L408-L427) · 2027-01-01</sub> |

### 그동안 푸시나 배포는 어떻게 되나요?

| 제품 | 답 |
| --- | --- |
| LitClaude | 막고 보고서에 적습니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/plugins/litclaude/lib/start-work-lifecycle.mjs#L3796) · 2027-01-01</sub> |
| LitCodex | 훅을 허용했다면 막고 보고서에 적습니다<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/plugins/litcodex/components/start-work-continuation/src/pre-tool-hook.ts#L301-L310) · 2027-01-01</sub> |
| LitOpenCode | 막고 보고서에 적습니다<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/src/autopilot-hooks.ts#L130-L143) · 2027-01-01</sub> |
| LitHermes | 막고 보고서에 적습니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/packages/lithermes-installer/assets/lithermes-plugin/autopilot.py#L1636-L1650) · 2027-01-01</sub> |
| LitGrok | 훅을 허용했다면 막고 보고서에 적습니다<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/.grok/hooks/pre-tool-use.mjs#L40-L67) · 2027-01-01</sub> |
| LitMuse | 훅을 허용했다면 막고 보고서에 적습니다<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/plugin/hooks/pre-tool-use.mjs#L160-L180) · 2027-01-01</sub> |
| LitGravity | 모델에게 하지 말라고 일러둡니다. 그래도 모델이 실행하면 막을 방법이 없습니다<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/plugin/hooks/lib/zero-touch.mjs#L16-L20) · 2027-01-01</sub> |
| LitPi | 막고, `lit approve x`를 입력할 때까지 기다립니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/README.md?plain=1#L107) · 2027-01-01</sub> |

### 파일은 어떻게 되돌리나요?

프로젝트 폴더에서 터미널로 실행합니다. 보고서에 실제 작업 id가 들어간 명령이 나옵니다. 터미널이 `litclaude-ai`, `litopencode`, `litgrok`을 모른다고 하면 그 자리에 `npx @litfamily/litclaude`, `npx @litfamily/litopencode`, `npx @litfamily/litgrok`을 쓰세요. LitPi에서는 에이전트에게 입력합니다.

| 제품 | 답 |
| --- | --- |
| LitClaude | `litclaude-ai start-work restore <id>`<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/docs/reference.md?plain=1#L651) · 2027-01-01</sub> |
| LitCodex | 보고서에 나온 `node … restore <id>` 명령을 붙여 넣습니다<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/plugins/litcodex/components/start-work-continuation/src/zero-touch.ts#L435) · 2027-01-01</sub> |
| LitOpenCode | `litopencode start-work restore <id>`<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/docs/guide.md?plain=1#L358) · 2027-01-01</sub> |
| LitHermes | `hermes lithermes restore <id>`<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/docs/reference.md?plain=1#L111) · 2027-01-01</sub> |
| LitGrok | `litgrok start-work restore <id>`<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/docs/guide.md?plain=1#L254) · 2027-01-01</sub> |
| LitMuse | 보고서에 나온 `npx … restore <id>` 명령을 붙여 넣습니다<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/docs/reference.md?plain=1#L442) · 2027-01-01</sub> |
| LitGravity | 보고서에 나온 `node … restore.mjs <id>` 명령을 붙여 넣습니다<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/plugin/hooks/lib/autopilot.mjs#L621) · 2027-01-01</sub> |
| LitPi | `lit undo`는 목록을 보여 주고, `lit undo yes`는 되돌립니다. 마지막 계획에만 쓸 수 있습니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/docs/reference.md?plain=1#L137-L154) · 2027-01-01</sub> |

### 자동 인계 메모를 쓰나요?

비율은 모델이 한 번에 읽을 수 있는 공간(컨텍스트)이 얼마나 찼는지를 말합니다.

| 제품 | 답 |
| --- | --- |
| LitClaude | 비율을 정하면 씁니다. Claude Code가 대화를 줄이기 직전의 짧은 저장은 늘 켜져 있습니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/docs/reference.md?plain=1#L571-L576) · 2027-01-01</sub> |
| LitCodex | 네, 40%에서 씁니다. 그다음 `/compact`는 직접 실행합니다<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/docs/auto-handoff.md?plain=1#L9) · 2027-01-01</sub> |
| LitOpenCode | 네, 40%에서 씁니다. 대화를 줄이고 메모를 다시 불러오는 일까지 합니다<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/README.md?plain=1#L78) · 2027-01-01</sub> |
| LitHermes | 비율을 정하면 씁니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/docs/automatic-handoff.md?plain=1#L5) · 2027-01-01</sub> |
| LitGrok | 비율을 정하고 상태 표시줄을 켜면 씁니다<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/docs/guide.md?plain=1#L678) · 2027-01-01</sub> |
| LitMuse | 비율을 정하면 씁니다<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/plugin/hooks/lib/auto-handoff.mjs#L1-L6) · 2027-01-01</sub> |
| LitGravity | 비율을 정하면 씁니다. `lit` 작업이 있는 대화에서는 답을 마칠 때마다 작은 메모도 남깁니다<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/plugin/hooks/lib/auto-handoff.mjs#L10-L12) · 2027-01-01</sub> |
| LitPi | 비율을 정하면 씁니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/lib/setup.mjs#L70-L71) · 2027-01-01</sub> |

### 카드는 어디에 나오나요?

| 제품 | 답 |
| --- | --- |
| LitClaude | 프롬프트 옆. 처음부터 켜져 있습니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/README.md?plain=1#L174-L175) · 2027-01-01</sub> |
| LitCodex | `litcodex hud`로 여는 별도 창. `litcodex sunset on`을 쓰면 Codex 맨 아래에 작은 카드가 나옵니다<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/README.md?plain=1#L176-L180) · 2027-01-01</sub> |
| LitOpenCode | 프롬프트 아래. 처음부터 켜져 있습니다<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/docs/guide.md?plain=1#L275) · 2027-01-01</sub> |
| LitHermes | `hermes --tui`에서 목표가 열려 있는 동안 프롬프트 아래. 기본 CLI에서는 답 안에 출력합니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/README.md?plain=1#L113) · 2027-01-01</sub> |
| LitGrok | `install --user --status-line`으로 설치하면 화면 맨 아래<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/docs/guide.md?plain=1#L443) · 2027-01-01</sub> |
| LitMuse | `status --card --watch`로 여는 별도 창<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/README.md?plain=1#L187) · 2027-01-01</sub> |
| LitGravity | `install --status-line`으로 설치하면 프롬프트 아래<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/docs/reference.md?plain=1#L359) · 2027-01-01</sub> |
| LitPi | 입력 칸 위. 처음부터 켜져 있습니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/README.md?plain=1#L138-L139) · 2027-01-01</sub> |

### 어떤 도우미가 함께 일하나요?

도우미는 검토처럼 일의 한 부분을 맡는 또 다른 에이전트입니다.

| 제품 | 답 |
| --- | --- |
| LitClaude | 전용 도우미 11개<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/tree/881be64e26b069efa0f4be5df046ee95f232e6c7/plugins/litclaude/agents) · 2027-01-01</sub> |
| LitCodex | 전용 도우미 13개<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/tree/35fef9ea3dd586884219a5c2d5a84f803a758420/plugins/litcodex/components/lit-loop/agents) · 2027-01-01</sub> |
| LitOpenCode | Lit Forge, Lit Prover 같은 전용 도우미<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/src/agents/specialists.ts#L183-L447) · 2027-01-01</sub> |
| LitHermes | Hermes의 도우미. LitHermes가 일을 나눠 맡깁니다<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/docs/reference.md?plain=1#L208) · 2027-01-01</sub> |
| LitGrok | 전용 도우미 11개<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/tree/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/.grok/agents) · 2027-01-01</sub> |
| LitMuse | 전용 도우미 11개. 허용한 뒤부터 쓸 수 있습니다<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/tree/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/plugin/agents) · 2027-01-01</sub> |
| LitGravity | 전용 도우미 11개<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/tree/e39f47377caaee7791807d207f5fc5f0deb76d36/plugin/agents) · 2027-01-01</sub> |
| LitPi | pi에는 도우미가 없어서 LitPi가 더해 줍니다. oh-my-pi에는 원래 있습니다<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/lib/helpers.mjs#L117) · 2027-01-01</sub> |

## 설치 자세히

제품마다 npm 패키지와 설치 프로그램이 따로 있습니다. 허브에는 공통 설치기가 없고, 한 제품이 다른 제품을 필요로 하지도 않습니다. 설치 프로그램이 무엇을 쓰고 무엇을 묻는지, 로그인은 어떻게 하는지는 제품마다 다르므로 각 제품 페이지에서 확인하세요. 제품마다 필요한 것과 설치한 뒤에 할 일은 [위의 비교표](#무엇이-필요한가요)에 있습니다.

LitGrok은 프로젝트의 `.grok/` 폴더에 들어갑니다. 모든 프로젝트에서 쓰려면 설치 명령에 `--user`를 붙이고, 나중에 제거할 때도 붙이세요. LitOpenCode는 OpenCode에 `lit-loop`가 아닌 다른 에이전트가 보일 때만 **Tab**을 누르면 됩니다.

아래 명령은 모든 제품에서 똑같이 쓸 수 있습니다. 제품 이름만 바꾸세요.

```sh
npx @litfamily/litclaude install --dry-run   # 무엇이 바뀌는지 보기
npx @litfamily/litclaude doctor              # 설치 점검
npx @litfamily/litclaude uninstall           # 제거
```

LitFamily 전체를 한꺼번에 점검하거나 제거하는 명령은 없습니다. 제거하기 전에는 직접 고친 파일이 어떻게 처리되는지 제품 페이지에서 확인하세요.

Claude Code를 쓴다면 Claude Code 안에서 이 허브의 플러그인 마켓플레이스로 LitClaude를 설치할 수도 있습니다.

```text
/plugin marketplace add wjgoarxiv/litfamily
/plugin install litclaude@litfamily
```

LitClaude는 두 경로 가운데 하나만 골라 계속 쓰세요. 그래야 같은 플러그인이 두 번 켜지지 않습니다. 마켓플레이스로는 플러그인 자체만 설치되고, 선택 사항인 상태 표시줄과 호스트 설정은 npm 설치 프로그램이 맡습니다. 자세한 내용은 [마켓플레이스 안내](marketplaces.md)에 있습니다.

## 제품별 입력 방법

`lit`을 요청 맨 앞에 붙이면 여덟 제품에서 모두 통합니다. LitGrok과 LitPi를 뺀 나머지는 맨 끝에 붙여도 됩니다.

아래 말은 모든 제품에서 똑같습니다.

| 입력 | 하는 일 |
| --- | --- |
| `lit <할 일>` | 일을 하고 확인까지 합니다 |
| `lit plan <할 일>` | 계획을 쓰고 시작할지 묻습니다 |
| `yes` | 그 계획을 시작합니다 |
| `lit now` | 어디까지 왔고 지금 무엇을 하면 되는지 알려 줍니다 |
| `lit now detail` | 최근 세션 전체를 보여 줍니다. LitPi에서는 프로젝트의 열린 계획을 보여 줍니다 |

### 멈출 때는 무엇을 입력하나요?

| 제품 | 답 |
| --- | --- |
| LitClaude | `handoff`<br /><sub>[1.1.27](https://github.com/wjgoarxiv/litclaude/blob/881be64e26b069efa0f4be5df046ee95f232e6c7/README.md?plain=1#L131) · 2027-01-01</sub> |
| LitCodex | `handoff`<br /><sub>[1.1.31](https://github.com/wjgoarxiv/litcodex/blob/35fef9ea3dd586884219a5c2d5a84f803a758420/README.md?plain=1#L162) · 2027-01-01</sub> |
| LitOpenCode | `handoff` 또는 `/lit-handoff`<br /><sub>[1.1.26](https://github.com/wjgoarxiv/litopencode/blob/7d17a9334dda0400c470f4894c5cabc39c777bca/README.md?plain=1#L104) · 2027-01-01</sub> |
| LitHermes | `handoff` 또는 `/lit-handoff`<br /><sub>[1.1.27](https://github.com/wjgoarxiv/lithermes/blob/136282d19218244d8c45007240bd034efad8b2c5/README.md?plain=1#L80) · 2027-01-01</sub> |
| LitGrok | `handoff`<br /><sub>[1.1.25](https://github.com/wjgoarxiv/litgrok/blob/c8c1ac87e043360e68a08f281fbdae2dfb9c8de6/README.md?plain=1#L158) · 2027-01-01</sub> |
| LitMuse | `lit handoff`<br /><sub>[1.1.24](https://github.com/wjgoarxiv/litmuse/blob/34f35877d7ad1ce9b6342b307f9ea10c8d32ce71/README.md?plain=1#L116) · 2027-01-01</sub> |
| LitGravity | `lit handoff`<br /><sub>[1.1.28](https://github.com/wjgoarxiv/litgravity/blob/e39f47377caaee7791807d207f5fc5f0deb76d36/README.md?plain=1#L83) · 2027-01-01</sub> |
| LitPi | `lit handoff`<br /><sub>[0.1.10](https://github.com/wjgoarxiv/litpi/blob/e41e4d188f57d662ba51c25cdb10448170e6fa6f/README.md?plain=1#L87) · 2027-01-01</sub> |

시작하는 말이 더 있는 제품도 있습니다. 계획은 LitOpenCode에서 `/start-work`, LitHermes에서 `/start-work <계획 파일>`, LitGravity에서 `lit start plans/<slug>.md`, LitPi에서 `lit start work`로도 시작합니다. 작업은 LitHermes에서 `/lit <할 일>`, LitGrok에서 `/litwork <할 일>`로도 시작합니다.

다음 세션에서는 저장한 인계 메모의 경로를 알려 주고, 읽은 뒤 이어서 해 달라고 부탁하세요. 파일 위치는 제품마다 다릅니다. 세션을 닫으면 작업도 멈추고, 새 세션이 앞일을 저절로 아는 것도 아닙니다. 그 사이를 잇는 것이 이 파일입니다.

## 전체 작업 흐름

큰 작업은 한 단계씩 나아가세요. 각 단계가 남긴 것을 다음 단계가 읽고, 필요 없는 단계는 건너뛰면 됩니다.

```text
계획하기 → 만들기 → 확인하기 → 다음 작업에 건네기
```

| 단계 | 남길 내용 |
| --- | --- |
| **계획** | 원하는 결과, 제약, 동작을 확인할 기준 |
| **구현** | 현재 프로젝트에 필요한 변경 |
| **검증** | 실행한 검사, 결과, 아직 확인하지 못한 부분 |
| **인계** | 결정 사항, 관련 파일 경로, 다음 행동 |

LitClaude에서는 단계마다 아래처럼 입력합니다. 다른 제품의 입력 방법은 각 제품 페이지에 있습니다.

| 단계 | LitClaude에서 입력하는 말과 하는 일 |
| --- | --- |
| 1. 넓게 보기 | `/litclaude:lit-brainstorm <질문>`<br />선택지를 많이 낸 뒤 점수를 매겨 몇 개로 추립니다 |
| 2. 구체화 | `/litclaude:deep-interview <아이디어>`<br />목표가 분명해질 때까지 에이전트가 질문합니다 |
| 3. 계획 | `lit-crucible <접근법>` 또는 `lit plan <할 일>`<br />crucible은 접근법의 약점을 먼저 찌른 뒤 계획으로 넘기고, lit-plan은 단계를 쓰고 승인을 기다립니다 |
| 4. 실행 | 계획에 `yes`, 또는 `lit loop <할 일>`<br />테스트와 확인을 거치며 작업합니다 |
| 5. 검토 | `/litclaude:review-work`<br />다섯 갈래로 검토하고 발견한 문제부터 알려 줍니다 |
| 6. 넘겨주기 | `handoff`<br />결정과 다음 할 일을 파일로 남깁니다 |

출처가 필요한 질문에는 조사 스킬을 쓰세요. 모든 제품에 있습니다. 이름은 `litresearch`이고, LitPi에서는 `litpi-research`입니다.

## 처음 맡겨 볼 작업

빈 폴더에서 외부 데이터나 설치가 필요 없는 작은 작업을 맡겨 보면 좋습니다.

```text
lit 외부 의존성 없이 HTML 파일 하나로 할 일 목록을 만들어줘.
추가·완료·삭제 동작을 구현하고, 확인한 내용과 다음 행동을 남겨줘.
```

결과물을 직접 열어 항목을 추가하고, 완료하고, 삭제해 보세요. 에이전트에게 무엇을 확인했고 무엇이 남았는지도 물어보세요. 에이전트가 브라우저를 쓸 수 없었다면, 파일이 생겼다는 사실만으로는 화면이 제대로 움직이는지 알 수 없습니다. LIT 마크는 작업 흐름이 시작됐다는 표시이고, 작업이 끝났는지는 따로 확인해야 합니다.

## 긴 작업

계획을 승인하고 점심을 먹으러 갔는데, 작업이 두 번째 줄에서 푸시를 물어보려고 멈춰 있으면 곤란합니다. 여덟 제품 모두 승인한 계획을 아무것도 묻지 않고 진행합니다. 첫 단계에 들어가기 전에 프로젝트 파일의 복사본을 저장하고, 내 컴퓨터 안에서 끝나는 단계는 에이전트가 직접 처리합니다. 되돌릴 수 없거나 컴퓨터 밖으로 나가는 일은 하지 않습니다. 푸시, 배포, 태그, 버전 올리기, 계획에 적지 않은 커밋입니다. 커밋을 허락하려면 계획에 `Run charter: commit on <branch> in <repo>` 줄을 넣으세요. 끝나면 보고서 하나에 끝낸 줄, 막힌 줄과 그 이유, 건너뛴 단계, 파일을 되돌리는 방법을 적습니다.

이런 일을 얼마나 확실히 막는지는 에이전트마다 다릅니다. 제품별 답은 [푸시나 배포는 어떻게 되나요](#그동안-푸시나-배포는-어떻게-되나요)에 있습니다.

비밀 정보가 든 파일과 아주 큰 파일은 복사본에서 빠집니다. 500MB 또는 파일 5만 개를 넘는 프로젝트에서는 가장 큰 폴더들도 빠집니다. 그 안에서 바뀐 것은 되돌릴 수 없으므로, 시작할 때와 보고서에서 그 폴더의 이름을 알려 줍니다. Git이 없으면 LitPi를 뺀 모든 제품은 복사본을 만들 수 없어서, 물어보며 하는 실행으로 바뀝니다.

직접 정하고 싶다면 제품의 `config autonomy ask`로 물어보는 실행을 켜세요(LitOpenCode는 `litopencode autonomy ask`, LitHermes는 `hermes lithermes config autonomy ask`). 그러면 그런 단계를 목록에 모아 둡니다. `lit approve`는 컴퓨터 안의 단계를, `lit approve x`는 밖으로 나가는 단계를 실행하고, `lit deny`는 모두 버립니다. 다른 답은 각 제품 페이지에 있습니다.

세 곳은 조금 다릅니다.

- **Antigravity CLI**는 훅이 셸 명령을 막을 방법을 주지 않습니다. LitGravity는 하지 말아야 할 단계를 모델에게 알려 줄 뿐, 강제하지는 못합니다.
- **Hermes Agent**는 코드를 고친 뒤에만 턴을 이어 갈 수 있습니다. 턴이 끝났는데 작업이 남아 있으면 다음 메시지를 보낼 때 이어집니다.
- **LitPi**는 언제나 대기 목록을 두고 일하므로 `config autonomy` 설정이 없습니다. 푸시, 배포, 태그, 새 버전 번호, 계획에 적지 않은 커밋은 목록에 올려 두고 나머지 줄을 계속 진행합니다. `lit approve x`를 치면 기다리던 것을 실행하고, `lit deny`를 치면 버립니다. Git이 없는 프로젝트도 복사해 두며 [복사하지 않는 파일의 기준](https://github.com/wjgoarxiv/litpi/blob/main/docs/reference_ko-KR.md#결과가-마음에-들지-않을-때)은 따로 있습니다. 파일은 `lit undo`로 되돌립니다. 복사본을 만들 수 없을 때도 계획은 시작하고, 되돌릴 수 없다고 알려 줍니다.

보호 장치는 명령을 글로 읽고 판단하므로 샌드박스처럼 완전히 막아 주지는 못합니다.

## 힌트, 설치 안내, 노을 카드

**`lit` 없이 쓴 프롬프트에도 힌트가 붙을 수 있습니다.** 작업 흐름은 시작하지 않습니다. 어떤 스킬이 할 일이 분명하면 모델에게 맞을 만한 스킬과 "해당 없음"을 함께 알려 주고, 모델이 직접 고릅니다. 저절로 불러오는 것은 없습니다. LitClaude, LitHermes, LitPi는 원래 들어 있는 스킬도 알려 주고, LitCodex, LitOpenCode, LitMuse, LitGravity는 설치한 확장만 알려 줍니다. LitGrok에서는 모델이 첫 도구를 쓸 때 힌트가 전해집니다. `lit` 없이도 답하는 질문이 하나 있습니다. 메시지 전체가 "현재 상황은?"처럼 어디까지 왔는지만 묻는 말이면 `lit now`와 같은 답이 나옵니다.

**설치 순서를 에이전트가 직접 읽을 수 있습니다.** 모든 설치 프로그램이 `install --agent`를 받습니다. 코딩 에이전트용으로 쓴 설치 안내를 출력할 뿐 아무것도 바꾸지 않습니다. README의 [설치 프롬프트](../README_ko-KR.md#설치)도 에이전트를 같은 순서로 안내합니다.

**카드에 노을이 깔립니다.** 색을 충분히 쓸 수 있는 어두운 터미널에서는 글자가 비워 둔 자리에 낮게 걸린 해가 들어갑니다. 그 밖의 환경에서는 평범한 카드가 나옵니다. 얼마나 움직이는지는 호스트마다 다릅니다. Antigravity CLI는 이벤트가 있을 때만 다시 그려서 그 사이에는 노을이 멈춰 있고, LitHermes는 기본 CLI에서는 멈춘 노을을, `hermes --tui`에서는 움직이는 노을을 그리며, Codex CLI의 하단 노을은 직접 켜기 전까지 꺼져 있습니다.

## 화면

확장 묶음 앞까지의 그림은 모두 제품이 직접 그린 화면입니다. 버려도 되는 프로젝트에서 설치 프로그램, 훅, 카드나 상태 표시줄, `lit adhd`의 답을 담았습니다.

### 제품마다 직접 그리는 화면

호스트마다 제품이 그릴 수 있는 자리가 다릅니다. 프롬프트 위나 아래에 카드를 두는 제품도 있고, 상태 표시줄이나 별도 창을 쓰는 제품도 있습니다. 호스트가 훅 문구를 화면에 띄우지 않으면 제품이 목록을 모델에게 넘기고, 모델이 그 목록을 다시 알려 줍니다.

<table>
<tr><td width="50%" valign="top"><img src="../assets/showcase/claude-inbox.webp" width="400" alt="Claude Code의 작업 끝 목록. start-work가 사용자 답을 기다리고, 대기 중인 4번 행(0.3.1로 올리고 태그 달고 배포), 보류된 단계 네 개 npm version patch, git tag v0.3.1, npm publish --access public, git push origin main --tags, 그리고 답 lit approve x, lit deny, lit skip-row, lit pause가 보인다." /><br /><b>LitClaude</b> · 물어보는 실행의 목록<br /><sub><code>config autonomy ask</code>를 켜면 버전 올리기, 태그, 배포, 푸시를 보류해 두었다가 정리할 답과 함께 목록 하나로 건넵니다. 묻지 않는 실행은 <a href="../README_ko-KR.md#이런-화면을-봅니다">README에 있는 보고서</a>로 끝납니다.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/codex-hud.webp" width="400" alt="litcodex hud라는 제목의 터미널 창에 뜬 LitCodex 카드. interview와 plan에 체크, work 2/5 진행 중, 다음 작업 Handle escaped quotes inside a quoted field, 도우미 레인 두 개 실행 중, Bash 단계, context 23%, 5h 31%, 1w 58%, main 브랜치, 픽셀 석양이 있다." /><br /><b>LitCodex</b> · 별도 창의 카드<br /><sub><code>litcodex hud</code>가 계획 단계, 다음 작업, 도우미 둘, 컨텍스트와 사용량 게이지를 그립니다.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../assets/showcase/hermes-goal-card.webp" width="400" alt="/lit-loop 뒤의 LitHermes 목표 카드. PLAN, RUNS, REVIEW에 체크, GATE 진행 중, proof 2/3과 아직 pending인 다음 기준 C003, 목표 Keep commas inside quoted CSV fields, 체크된 실행 R001, gate CLOSED가 보인다." /><br /><b>LitHermes</b> · 목표와 관문<br /><sub>기준마다 서명된 테스트 실행이 붙어야 완료가 됩니다. 여기서는 셋 중 둘만 증명되어 관문이 아직 닫혀 있습니다.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/opencode-card-lanes.webp" width="400" alt="작업 중인 LitOpenCode LIT 카드. work 단계의 단계 표시, 세 작업 중 첫 번째와 다음 작업 이름, 레인 세 개(둘은 실행 중, 하나는 완료), context 23%, 5h 31%, 1w 58% 사용량, 석양이 있다." /><br /><b>LitOpenCode</b> · 프롬프트 아래 카드<br /><sub>단계 표시, 지금 작업과 다음 작업, 도우미 셋과 각 상태, 컨텍스트와 사용량 게이지를 보여 줍니다.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../assets/showcase/grok-status-line.webp" width="400" alt="Grok Build 세션의 LitGrok 상태 카드. 위 테두리에 LIT 표시와 litwork, plan에 체크하고 work 3/7이 켜진 단계 지도, 다음 작업 이름, litwork 스킬과 통과한 테스트, 에이전트 두 개, 아래 테두리의 컨텍스트·모델·브랜치, 별과 함께 반쯤 잠긴 해가 있다." /><br /><b>LitGrok</b> · 상태 표시줄<br /><sub>프롬프트 아래 테두리 카드에 작업 게이지와 다음 작업, 통과한 테스트, 에이전트 두 개, 지금 도는 도구가 나옵니다.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/muse-install.webp" width="400" alt="LitMuse 설치 질문. LIT 1/2 표시 아래 Approvals [y/N]. Muse는 승인한 플러그인 훅과 에이전트만 실행하며, Yes는 21개(훅 10개, 에이전트 11개)를 지금 승인하고 No는 나중에 쓸 명령을 출력한다. Yes와 No 버튼이 있고 No가 기본값이다." /><br /><b>LitMuse</b> · 설치하고 한 번 승인<br /><sub>Muse는 승인한 플러그인 훅과 에이전트만 실행하므로, 설치 프로그램이 한 번만 묻고 기본값은 No입니다.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../assets/showcase/gravity-adhd-ko.webp" width="400" alt="agy 창에서 lit adhd를 한국어로 실행한 화면. 처음 봄, 지금 할 일, 입력, 이유, 읽음 2/2 세션 줄이 보인다." /><br /><b>LitGravity</b> · 쉬었다 돌아왔을 때<br /><code>lit adhd</code><br /><sub>지금 할 일 하나와 무엇을 입력할지, 그 이유를 알려 줍니다. 쓰는 언어로 답합니다.</sub></td><td width="50%" valign="top"><img src="../assets/showcase/pi-card.webp" width="400" alt="같은 계획의 LitPi 카드 세 장. WORK는 작업 1/3, 다음은 2번 줄이고 에이전트가 생각하는 중이다. YOUR TURN은 한 단계가 lit approve x나 lit deny를 기다린다. DONE은 세 줄이 모두 끝났고 lit review로 검토할 수 있다." /><br /><b>LitPi</b> · 입력 칸 위의 카드<br /><sub>같은 계획이 일하는 중일 때, 답을 기다릴 때, 끝났을 때입니다. 기다리는 것이 있으면 테두리가 호박색으로 바뀝니다.</sub></td></tr>
</table>

### 시작하는 순간

<p align="center"><img src="../assets/showcase/codex-activation.webp" width="548" alt="Codex 터미널 창. 프롬프트 lit loop make the CSV parser keep commas inside quoted fields 다음에 LIT 마크, LIT IGNITED · lit-loop 줄, 목표 질문 Set goal for this lit-loop: /goal npm test exits 0 and this is done (yes / no)와 답마다 하는 일이 나오고, 이어서 LIT 카드가 interview와 plan에 체크, work 2/5 진행 중, 계획의 행 셋(끝남, 진행 중, 대기)을 보여 준다." /></p>

Codex CLI 세션에서 LitCodex가 동작하는 모습입니다. `lit`으로 시작한 요청에는 LIT 마크와 그 요청을 맡은 작업 흐름의 이름이 함께 나오기 때문에, 지금 어떤 모드가 돌고 있는지 한눈에 알 수 있습니다. 테스트 명령이 있는 프로젝트에서는 한 단어로 받아들일 수 있는 목표도 제안하고, 그 아래 카드에 계획의 행을 보여 줍니다. 다른 제품은 각 호스트에 맞는 방식으로 시작을 알립니다.

### 흐름 놓치지 않기

워크플로 두 개와 도우미 세 개가 함께 돌면 LIT 카드가 그 흐름을 줄로 그립니다. 정신없던 하루 끝에 새 세션에서 `lit now`를 치면 최근 세션을 읽고 지금 할 일 하나와 무엇을 입력할지, 그 이유를 알려 줍니다. `lit now detail`은 최근 세션 전체를 보여 주고, `go`를 치면 다음 단계를 이어서 시작합니다. 이미 일하던 세션에서는 `lit now`가 그 일이 어디까지 왔는지 알려 줍니다. `lit adhd`도 같은 명령입니다. LitPi는 지금 연 폴더만 봅니다. 거기 있는 열린 계획과 기다리는 단계, 인계 메모를 읽습니다.

<table>
<tr><td colspan="2" valign="top"><img src="../assets/showcase/card-threads.webp" width="820" alt="스레드 줄이 보이는 LIT 카드. 실행 중인 lit-loop, 그 아래 GREEN 2/5에서 막힘으로 표시된 start-work, 실행 중인 세 레인 executor 3/6, librarian-researcher 1/4, lit-verifier 1/3으로 갈라지는 줄이 있다. 아래에 start-work와 lit-loop 스킬, 컨텍스트 23%, 5h 31%, 1w 58%, main 브랜치가 있고 오른쪽에 픽셀 노을이 있다." /><br /><b>LIT card</b> · 스레드 줄<br /><sub>LitClaude 화면입니다. lit-loop 아래에 start-work가 있고 도우미 셋이 나란히 일합니다.</sub></td></tr>
<tr><td colspan="2" valign="top"><img src="../assets/showcase/adhd-verdict-ko.webp" width="820" alt="LitClaude의 lit adhd 화면. 09:10 이후 1개 끝남, 1개가 기다림. 지금 할 일은 payments-api에서 release-v2의 멈춘 단계를 승인하거나 취소하는 것이고, 입력은 lit approve, 이유와 안 했을 때의 결과, 읽음 2/2 세션이 이어진다." /><br /><b>lit-adhd</b> · 지금 할 일 하나<br /><code>lit now</code>, <code>lit adhd</code>와 같은 명령</td></tr>
</table>

### 남의 기법 배워 오기

글, 게시물, PDF, 저장소를 <code>lit hijack</code>에 주고 내 스킬 이름을 적으면 됩니다. 출처마다 어디서 왔고 라이선스가 무엇을 허락하는지 적고, 자기 말로 사양을 쓴 뒤 격리된 곳에서 구현합니다. 같은 미공개 프롬프트로 이전 스킬과 새 스킬을 돌려 보고, 마지막에 이식 보고서를 남깁니다.

<table>
<tr><td width="50%" valign="top"><img src="../assets/showcase/hijack-report.webp" width="400" alt="이식 보고서. 가져온 기법 다섯 개와 비교 결과(새 스킬 2/2, 이전 스킬 0/2), 이유를 단 남긴 기법 여섯 개, 출처를 아이디어만으로 표시한 출처 표, 노출·출처 표기·재검토 절이 있다." /><br /><b>lit-hijack</b> · 이식 보고서<br /><code>lit hijack https://x.com/… into .claude/skills/promo-brief</code></td><td width="50%" valign="top"><img src="../assets/showcase/hijack-ab.webp" width="400" alt="프로모 브리프 네 개를 나란히 놓은 한눈 보기. 이전 스킬 두 개, 새 스킬 두 개이며 새 브리프에는 핵심 한 줄, 실제 자료, 시간 붙은 장면, 거절 조건 절이 있다." /><br /><b>lit-hijack</b> · 이전 스킬과 새 스킬<br /><sub>증거 화면입니다. 같은 프롬프트로 이전 스킬 두 번, 새 스킬 두 번을 돌려 나란히 놓았습니다. 이전 브리프는 없는 제품 기능을 지어내고, 새 브리프는 대신 묻습니다.</sub></td></tr>
</table>

## 확장 묶음으로 만든 파일

아래 그림은 파일이고, 제품이 직접 만들지는 않습니다. 따로 떨어진 저장소 [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills)에 있는 LitFamily 확장이 만듭니다. 2026-11-10에 제품을 가볍게 두려고 스킬을 그쪽으로 옮겼고, 쓰는 것만 더하면 됩니다.

제품마다 원래 스킬 이름으로 짧은 안내를 남겨 두었습니다. LitPi는 안내 하나로 모두 맡습니다. 발표자료를 부탁하면 에이전트가 확장이 무엇을 더하는지 말하고 설치할지 y/N으로 한 번 묻습니다. 좋다고 답하면 확장을 설치하고 발표자료를 만들며, 아니라고 하면 아무것도 설치하지 않습니다. 터미널에서는 `<제품> extensions install <이름>`이 계획을 보여 주고 같은 질문을 합니다. Claude Code에서는 확장 묶음이 플러그인이고, 다른 에이전트에는 그 에이전트에 맞춘 복사본이 들어갑니다. 확장은 LitFamily 제품 없이도 돌아갑니다. [직접 설치하는 방법](https://github.com/wjgoarxiv/wjgoarxiv-skills/blob/main/README_ko-KR.md#빠른-시작)도 있습니다.

| 확장 묶음 | 만드는 것과 스킬 |
| --- | --- |
| `decks` | 파워포인트 발표자료<br />`lit-pptx` |
| `documents` | 워드 문서<br />`lit-docx` |
| `sheets` | 엑셀 파일<br />`lit-xlsx` |
| `figures` | 다이어그램, P&ID, 실험 장치도와 단면도, 데이터 그래프<br />`lit-diagram-drawer`, `lit-schematic`, `lit-scientific-visualization` |
| `design` | 웹 화면, 다 만든 화면의 시각 검사<br />`frontend-ui-ux`, `visual-qa` |
| `video-covers` | 짧은 영상과 README 표지<br />`lit-typographic-motion`, `readme-studio` |
| `3dscenes` | 3D 장면과 모델. 그림으로 뽑는 데 필요한 Blender는 함께 설치되지 않습니다<br />`3d-director`, `3d-build`, `3d-lookdev`, `3d-assets`, `3d-web`, `3d-review`, `3d-plant` |

3D를 부탁했을 때 스킬을 설치할지 묻는 제품은 LitPi뿐입니다. 다른 제품에서는 설치 끝에 확장을 물을 때 좋다고 답하거나 직접 더하세요. 명령의 끝부분은 제품마다 다릅니다.

```sh
npx @litfamily/litclaude extensions install 3dscenes
npx @litfamily/litgravity extensions install --family 3dscenes
```

LitClaude는 첫 번째 형식을 씁니다. LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse, LitGravity는 두 번째 형식에 자기 이름을 넣어 씁니다.

<table>
<tr><td width="25%" valign="top"><img src="../assets/showcase/pid-column.webp" width="200" alt="증류탑 탑정부 P&amp;ID. 증류탑, 셸앤튜브 응축기, 환류 드럼, 환류 펌프 두 대, ISA 계기 기호가 있고 오른쪽에 범례, 아래에 표제란이 있다." /><br /><b>lit-schematic</b> · P&amp;ID</td><td width="25%" valign="top"><img src="../assets/showcase/deck-newsroom.webp" width="200" alt="뉴스룸 스타일 10장 덱의 한눈 보기. 검은 마스트헤드 띠, 주황색 데이터 계열, 막대·선 차트와 큰 숫자가 보인다." /><br /><b>lit-pptx</b> · 뉴스룸 덱</td><td width="25%" valign="top"><img src="../assets/showcase/docx-report.webp" width="200" alt="한국어 운영 결과 보고서 세 쪽. 첫 쪽에 핵심 수치 세 개와 승인 요청 상자가 있고, 이어지는 쪽에는 괘선 표와 번호 붙은 절이 있다." /><br /><b>lit-docx</b> · 한국어 보고서</td><td width="25%" valign="top"><img src="../assets/showcase/ui-dashboard.webp" width="200" alt="Coldline 운영 대시보드. 수치 카드 네 장, 지금 표시가 있는 계획 대비 배송 막대 차트, 온도 이탈 목록이 있다." /><br /><b>frontend-ui-ux</b> · 대시보드</td></tr>
</table>

## 제품은 어떻게 연결되나요?

허브는 제품과 문서를 찾는 안내서입니다. 작업을 실행하지는 않습니다. 쓰는 호스트에 맞는 제품 하나를 고르면, 그 프로젝트 안에 계획과 작업 파일, 확인 결과, 인계 메모를 남깁니다. 기록 위치는 제품별 안내를 따릅니다.

```mermaid
flowchart TB
    Hub["LitFamily 허브: 안내와 스킬 목록"] -. "제품 찾기" .-> User["호스트와 제품 한 쌍 선택"]
    User --> C["Claude Code + LitClaude"]
    User --> H["Hermes Agent + LitHermes"]
    User --> X["Codex CLI + LitCodex"]
    User --> O["OpenCode + LitOpenCode"]
    User --> G["Grok Build + LitGrok"]
    User --> M["Muse Code + LitMuse"]
    User --> A["Antigravity CLI (agy) + LitGravity"]
    User --> P["pi 또는 oh-my-pi + LitPi"]
    C --> CP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    H --> HP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    X --> XP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    O --> OP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    G --> GP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    M --> MP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    A --> AP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    P --> PP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
```

여덟 제품 가운데 쓰는 도구에 맞는 하나를 고르세요. 공통 실행 환경이나 제품 사이의 의존성은 없습니다. 그림은 작업 흐름을 요약한 것이며, 실제 명령·권한·기록 형식은 각 호스트의 방식을 따릅니다.

## 스킬과 마켓플레이스

스킬 이름보다 하려는 작업을 먼저 고르세요. [스킬 목록](skills.md)에는 모든 기본 스킬과 보조 문서가 필요한 호스트와 함께 정리되어 있습니다.

제품마다 작업 자체를 돌리는 작은 핵심만 들어 있습니다. `lit` 활성화, `lit-loop`, `lit-plan`, `start-work`, `review-work`, `litgoal`, `lit-handoff`, 영어와 한국어 문장을 다듬는 `lit-humanizer` 같은 것들입니다. `lit-adhd`(또는 `lit-rewind`)와 `lit-hijack`도 이 핵심에 들어갑니다. LitPi에서는 `litpi-plan`, `litpi-review`처럼 이름이 `litpi-`로 시작합니다. 파일을 만드는 스킬은 [확장 묶음](#확장-묶음으로-만든-파일)에 있습니다.

이름이 같은 스킬이라도 다른 호스트에서 그대로 쓸 수 있는 것은 아니므로, 쓰는 에이전트에 맞는 제품을 설치하세요. 루트 `skills/`에는 독립 배포를 검토한 스킬을 제공하며, 현재 Grok Build용 `lit-humanizer` 전체 폴더의 파일 해시와 참조 경로를 확인했습니다. 다른 호스트용 변형은 목록의 제품명, 원본 경로와 커밋으로 추적할 수 있습니다.

[Claude 마켓플레이스와 Codex 연결](marketplaces.md) · [출시 상태](release-status.md) · [브랜드 이미지와 라이선스](../assets/brand/README.md)

## 제품 표지

제품마다 표지는 석양 모양의 상태 카드가 작업 도중에 멈춘 장면이고, 맨 아래 줄에서 그 제품 이름이 켜져 있습니다. 카드는 제품이 작업하는 동안 실제로 보여 주는 카드를 본떠 그렸기 때문에, 표지만 봐도 내 세션이 어떤 모습일지 알 수 있습니다. 쓰는 에이전트에 맞는 것을 고르세요.

<table>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litclaude"><img src="../assets/brand/exports/claude-cover.webp" width="400" alt="LitClaude 표지: 석양 모양의 LIT 상태 카드에 작업 3/7의 start-work, 레인 하나는 돌고 둘은 대기, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 CLAUDE." /></a><br /><strong>LitClaude</strong> · Claude Code<br /><sub>작업 3/7의 start-work, 도우미 하나는 일하고 둘은 대기</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litcodex"><img src="../assets/brand/exports/codex-cover.webp" width="400" alt="LitCodex 표지: 석양 모양의 LIT 상태 카드에 litcodex hud 안에서 work 2/5의 start-work와 레인 세 개, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 CODEX." /></a><br /><strong>LitCodex</strong> · Codex CLI<br /><sub><code>litcodex hud</code> 안에서 work 2/5의 start-work와 도우미 셋</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/lithermes"><img src="../assets/brand/exports/hermes-cover.webp" width="400" alt="LitHermes 표지: 석양 모양의 LIT 상태 카드에 proof 2/3에서 관문이 닫힌 lit-loop 목표, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 HERMES." /></a><br /><strong>LitHermes</strong> · Hermes Agent<br /><sub>proof 2/3에서 관문이 닫힌 lit-loop 목표</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litopencode"><img src="../assets/brand/exports/opencode-cover.webp" width="400" alt="LitOpenCode 표지: 석양 모양의 LIT 상태 카드에 기준 다섯 개를 늘어놓은 criterion 2/5의 lit-loop, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 OPENCODE." /></a><br /><strong>LitOpenCode</strong> · OpenCode<br /><sub>기준 다섯 개를 늘어놓은 criterion 2/5의 lit-loop</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgrok"><img src="../assets/brand/exports/grok-cover.webp" width="400" alt="LitGrok 표지: 석양 모양의 LIT 상태 카드에 에이전트 두 개와 통과한 테스트 12개가 보이는 work 3/7의 litwork, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 GROK." /></a><br /><strong>LitGrok</strong> · Grok Build<br /><sub>에이전트 두 개와 통과한 테스트 12개가 보이는 work 3/7의 litwork</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litmuse"><img src="../assets/brand/exports/muse-cover.webp" width="400" alt="LitMuse 표지: 석양 모양의 LIT 상태 카드에 litmuse status --card 안에서 작업 1/3의 start-work와 레인 두 개, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 MUSE." /></a><br /><strong>LitMuse</strong> · Muse Code<br /><sub><code>litmuse status --card</code> 안에서 작업 1/3의 start-work와 도우미 둘</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgravity"><img src="../assets/brand/exports/gravity-cover.webp" width="400" alt="LitGravity 표지: 석양 모양의 LIT 상태 카드에 마지막에 쓴 도구가 보이는 plan 1/3의 start-work, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 GRAVITY." /></a><br /><strong>LitGravity</strong> · Antigravity CLI<br /><sub>마지막에 쓴 도구가 보이는 plan 1/3의 start-work</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litpi"><img src="../assets/brand/exports/pi-cover.webp" width="400" alt="LitPi 표지: 석양 모양의 LIT 상태 카드에 2/3까지 온 계획과 답을 기다리는 git push, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 PI." /></a><br /><strong>LitPi</strong> · pi와 oh-my-pi<br /><sub>2/3까지 온 계획과 답을 기다리는 git push</sub></td></tr>
</table>

## 공식 패키지

아래 여덟 개가 LitFamily의 공식 빌드입니다. 모두 각자의 공개 저장소에서 `@litfamily` 범위로 npm에 배포되며, npm 출처 증명(provenance)이 패키지와 그것을 빌드한 GitHub Actions 실행을 이어 줍니다.

| 제품 | 패키지와 소스 |
| --- | --- |
| LitClaude<br />Claude Code | [@litfamily/litclaude](https://www.npmjs.com/package/@litfamily/litclaude)<br />[소스](https://github.com/wjgoarxiv/litclaude) |
| LitCodex<br />Codex CLI | [@litfamily/litcodex](https://www.npmjs.com/package/@litfamily/litcodex)<br />[소스](https://github.com/wjgoarxiv/litcodex) |
| LitOpenCode<br />OpenCode | [@litfamily/litopencode](https://www.npmjs.com/package/@litfamily/litopencode)<br />[소스](https://github.com/wjgoarxiv/litopencode) |
| LitHermes<br />Hermes Agent | [@litfamily/lithermes](https://www.npmjs.com/package/@litfamily/lithermes)<br />[소스](https://github.com/wjgoarxiv/lithermes) |
| LitGrok<br />Grok Build | [@litfamily/litgrok](https://www.npmjs.com/package/@litfamily/litgrok)<br />[소스](https://github.com/wjgoarxiv/litgrok) |
| LitMuse<br />Muse Code | [@litfamily/litmuse](https://www.npmjs.com/package/@litfamily/litmuse)<br />[소스](https://github.com/wjgoarxiv/litmuse) |
| LitGravity<br />Antigravity CLI | [@litfamily/litgravity](https://www.npmjs.com/package/@litfamily/litgravity)<br />[소스](https://github.com/wjgoarxiv/litgravity) |
| LitPi<br />pi, oh-my-pi | [@litfamily/litpi](https://www.npmjs.com/package/@litfamily/litpi)<br />[소스](https://github.com/wjgoarxiv/litpi) |

받은 패키지가 공식 빌드인지 확인하려면 npm에 출처 증명을 물어보세요. 공식 패키지는 SLSA 출처 증명 유형을 보여 줍니다.

```sh
npm view @litfamily/litclaude dist.attestations.provenance.predicateType
# https://slsa.dev/provenance/v1
```

예전에 쓰던 범위 없는 이름(`litclaude-ai`, `lithermes-ai`, `litcodex-ai`, `litopencode`, `litgrok-ai`)은 2026-09-16에 내렸습니다. 지금 그 이름으로 올라온 패키지는 저희 것이 아닙니다. LitFamily를 인용할 때는 저장소의 [CITATION.cff](../CITATION.cff)(GitHub의 "Cite this repository")를 쓰세요. 제품들이 함께 쓰는 방법은 기술 보고서로 정리해 두었습니다: Go, W. (2026). *LitFamily Method: plan, prove, hand off. One workflow ported to seven coding-agent harnesses*. Zenodo. [doi:10.5281/zenodo.24052172](https://doi.org/10.5281/zenodo.24052172).

## 문제 해결

기존 설정을 보관하고, 설치를 교체하기 전에 제품의 이전 안내를 읽으세요. 소유권 검사에서 설치를 거절하면 오류와 기존 파일을 보존하세요. 재시도를 위해 상태 파일부터 지우지 마세요.

점검과 제거에는 `litgrok doctor`나 `litopencode uninstall`처럼 쓰는 제품의 명령을 사용하세요.

문제가 생기면 [지원 안내](../SUPPORT.md)에 따라 제품과 호스트 버전, 민감한 내용을 가린 명령, 예상한 동작과 실제 출력을 남겨 주세요. 설치, 스킬 찾기, 작업 마무리 가운데 어디에서 막혔는지도 알려 주세요. 공개, 파괴적 작업과 접근 권한 변경에는 프로젝트에서 요구하는 승인이 계속 필요합니다.

## 명예의 벽

LitFamily는 사람들이 서로 알려 주면서 자랍니다. 프롬프트에 `lit invite @<깃허브-아이디>`를 입력하면 누가 알려 줬는지 기록되고, 내 컴퓨터의 카드에 특별한 꾸밈이 열립니다. LitGrok에서는 터미널에서 `litgrok invite @<깃허브-아이디>`를 실행하세요. LitPi에는 이 명령이 없습니다. 어디로도 아무것도 보내지 않습니다. 여기에 이름을 올리고 싶다면 이 저장소 Discussions에 고정된 "누가 초대했나요?" 글에 `invited by @<깃허브-아이디>`라고 남겨 주세요. 초대한 사람은 직접 확인해서 올립니다.

아직 등록된 사람은 없습니다.
