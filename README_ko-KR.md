<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/exports/litfamily-cover-motion-still.webp" /><img src="assets/brand/exports/litfamily-cover-motion.webp" width="100%" alt="LitFamily 모션 커버: 석양 모양의 LIT 상태 카드. 어두운 바다 위로 줄무늬 해가 지는 그림 앞에 큰 픽셀 글자 LITFAMILY가 있고, 위쪽에 interview, plan, work, review, done 단계 표시와 모서리의 KEEP THE WORK LIT. 문구, 해 양옆에 일곱 호스트 Claude Code, Codex CLI, Hermes Agent, OpenCode, Grok Build, Muse Code, Antigravity, 맨 아래 줄에 일곱 제품 이름이 있다." /></picture></p>
<p align="center"><a href="assets/brand/exports/litfamily-cover-motion-still.webp">정지 프레임 보기</a></p>

# LitFamily

**Keep the work lit.**

**LitFamily는 AI 코딩 에이전트가 "다 됐어요"라고 말하기 전에 자기 작업을 직접 확인하게 하고, 다음 세션이 이어서 시작할 수 있도록 기록을 남기게 합니다. 에이전트마다 하나씩, 모두 일곱 가지가 있고, 내가 쓰는 에이전트용 하나만 설치하면 됩니다.**

에이전트에게 기능을 하나 부탁하면 코드를 쓰고 끝났다고 말합니다. 그런데 다음 날 보니 테스트는 한 번도 돌지 않았습니다. 새 세션을 열면 프로젝트 설명을 처음부터 다시 해야 합니다. LitFamily를 쓰면 에이전트가 먼저 "끝났다"의 뜻을 적고, 바꾼 것을 테스트하고, 무엇을 확인했고 무엇을 확인하지 못했는지 알려 준 뒤, 다음 세션이 읽을 기록을 남깁니다.

### 두 가지 사용법

**간단하게.** 평소처럼 요청을 쓰고, 앞이나 끝에 `lit`을 붙입니다. 예: `src/dates.js의 날짜 파싱 버그 고쳐줘 lit`. 에이전트가 목표를 정하고, 테스트하고, 결과를 확인한 뒤 확인한 내용을 알려 줍니다. Grok Build와 OpenCode는 시작하는 방법이 조금 다릅니다. 제품별 첫 줄은 [설치한 다음에는](#설치한-다음에는)에 있습니다.

**본격적으로.** 큰 작업은 한 단계씩 나아갑니다. 각 단계가 남긴 파일을 다음 단계가 읽고, 필요 없는 단계는 건너뛰면 됩니다. LitClaude에서는 아래처럼 입력하고, 다른 제품의 입력 방법은 각 제품 README에 있습니다.

| 단계 | LitClaude에서 | 하는 일 |
| --- | --- | --- |
| 1. 넓게 보기 | `/litclaude:lit-brainstorm <질문>` | 선택지를 많이 낸 뒤 점수를 매겨 몇 개로 추립니다 |
| 2. 구체화 | `/litclaude:deep-interview <아이디어>` | 목표가 분명해질 때까지 에이전트가 질문합니다 |
| 3. 계획 | `lit-crucible <접근법>` 또는 `/litclaude:lit-plan <작업>` | crucible은 접근법의 약점을 먼저 찌른 뒤 계획으로 넘기고, lit-plan은 단계를 쓰고 승인을 기다립니다 |
| 4. 실행 | 계획에 `yes`, 또는 `/litclaude:lit-loop <작업>` | 테스트와 확인을 거치며 작업합니다 |
| 5. 검토 | `/litclaude:review-work` | 다섯 갈래로 검토하고 발견한 문제부터 알려 줍니다 |
| 6. 넘겨주기 | `handoff` | 결정과 다음 할 일을 파일로 남깁니다 |

<p align="center">
<img src="assets/brand/readme/badge-version.svg" alt="출시: npm" />
<img src="assets/brand/readme/badge-license.svg" alt="MIT license" />
<img src="assets/brand/readme/badge-family.svg" alt="Seven independent ports" />
<a href="https://doi.org/10.5281/zenodo.23964271"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.23964271.svg" alt="DOI 10.5281/zenodo.23964271" /></a>
</p>

**[설치](#설치) · [작업 예시](#이런-걸-만들-수-있어요) · [실제 화면](#실제-화면) · [빠른 시작](#빠른-시작) · [주요 기능](#주요-기능) · [명령과 훅](#명령과-훅) · [링크](#링크) · [English](README.md)**

작업 흐름이 핵심이고, 이것만으로도 따로 돌아갑니다. 작업이 도는 동안 제품마다 자기 호스트 안에 그 작업을 그려 보여 줍니다. 계획이 어디까지 왔고 다음은 무엇인지 보여 주는 카드, 확인을 통과해야만 완료로 바뀌는 목표, 혼자 실행하지 않은 단계를 마지막에 모아 주는 목록 하나입니다. 아래 그림은 그런 화면 네 개입니다. [이런 걸 만들 수 있어요](#이런-걸-만들-수-있어요)에서 일곱 제품의 화면을 하나씩 보고, 이어서 LitFamily 확장이 만드는 파일과 설치 방법을 볼 수 있습니다.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/card-threads.webp" width="400" alt="Claude Code의 LIT 카드. GREEN 2/5에서 멈춘 lit-loop, 그 아래 3/6으로 도는 start-work, 옆에서 함께 도는 도우미 레인 세 개가 보인다." /><br /><sub>LitClaude · LIT 카드</sub></td><td width="50%" valign="top"><img src="assets/showcase/codex-hud.webp" width="400" alt="터미널 창의 LitCodex 카드. work 2/5의 lit-loop, 다음 작업 이름, 도는 중인 도우미 레인 두 개, 컨텍스트와 사용량 게이지, 픽셀 석양이 있다." /><br /><sub>LitCodex · 별도 창의 카드</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/hermes-goal-card.webp" width="400" alt="LitHermes 목표 카드. PLAN, RUNS, REVIEW에 체크, GATE 진행 중, proof 2/3, 실행 R001, gate CLOSED가 보인다." /><br /><sub>LitHermes · 목표와 관문</sub></td><td width="50%" valign="top"><img src="assets/showcase/grok-status-line.webp" width="400" alt="Grok Build의 LitGrok 상태 카드. 다음 작업 이름이 붙은 work 3/7, 통과한 테스트, 에이전트 두 개, 컨텍스트·모델·브랜치, 석양이 있다." /><br /><sub>LitGrok · 상태 표시줄</sub></td></tr>
</table>

## 설치

제품마다 npm 패키지가 따로 있고, 각각 에이전트 하나를 위해 만들어졌습니다. 지금 쓰는 에이전트를 찾아 그 줄의 명령을 터미널에 붙여 넣으면 됩니다. 하나만 설치하면 되고, 다른 제품이 함께 필요하지는 않습니다.

### 에이전트 고르기

| 쓰는 에이전트 | 제품 | 설치 명령 |
|---|---|---|
| Claude Code | [LitClaude](https://github.com/wjgoarxiv/litclaude) | `npm exec --yes --package @litfamily/litclaude -- litclaude install --yes` |
| Hermes Agent | [LitHermes](https://github.com/wjgoarxiv/lithermes) | `npx --yes --package @litfamily/lithermes -- lithermes install --yes --no-style` |
| Codex CLI | [LitCodex](https://github.com/wjgoarxiv/litcodex) | `npm exec --yes --package @litfamily/litcodex -- litcodex install` |
| OpenCode | [LitOpenCode](https://github.com/wjgoarxiv/litopencode) | `npm exec --package @litfamily/litopencode -- litopencode install` |
| Grok Build | [LitGrok](https://github.com/wjgoarxiv/litgrok) | `npm exec --yes --package @litfamily/litgrok -- litgrok install` |
| Muse Code | [LitMuse](https://github.com/wjgoarxiv/litmuse) | `npx @litfamily/litmuse install` |
| Antigravity CLI (`agy`) | [LitGravity](https://github.com/wjgoarxiv/litgravity) | `npx @litfamily/litgravity install` |

npm이 함께 설치된 Node.js와 해당 에이전트가 있어야 합니다. LitCodex는 Node.js 22 이상, LitHermes는 18 이상이 필요합니다. 설치 프로그램이 무엇을 바꾸는지, 설치 중에 무엇을 묻는지, 바뀔 내용을 미리 보는 방법과 제거하는 방법은 각 제품 README에 정리되어 있습니다.

LitMuse와 LitGravity는 Node.js 20 이상이 필요합니다. LitMuse는 Meta와 제휴하지 않은 독립 커뮤니티 프로젝트입니다.

### 코딩 에이전트에게 설치 맡기기

쓰고 있는 코딩 에이전트에게 설치를 맡기고 싶다면 아래 프롬프트를 붙여 넣으세요. 에이전트가 맞는 LitFamily 제품을 고른 뒤, 그 제품 README에 에이전트용으로 적힌 설치 순서를 그대로 따릅니다.

```text
내가 쓰는 코딩 에이전트에 맞는 LitFamily 제품을 설치해 줘.
1. 어떤 에이전트용인지 모르겠으면 먼저 물어봐. Claude Code, Codex CLI, OpenCode, Hermes Agent, Grok Build, Muse Code, Antigravity CLI(agy) 중 하나야. 각각 맞는 제품은 LitClaude, LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse, LitGravity야.
2. 그 제품의 GitHub README(github.com/wjgoarxiv/<소문자 제품 이름>)를 열고, 코딩 에이전트용 설치 프롬프트를 따라 해. 공식 npm 패키지 @litfamily/<소문자 제품 이름>만 써.
3. 무엇이든 바꾸기 전에 계획을 먼저 보여 주고 내가 좋다고 할 때까지 기다려.
4. 설치가 끝나면 그 제품의 점검 명령(doctor 또는 status)을 돌리고, 무엇을 어디에 썼는지와 에이전트를 어떻게 다시 시작해야 불러오는지 알려 줘.
```

Claude Code를 쓴다면 Claude Code 안에서 이 허브의 플러그인 마켓플레이스로 LitClaude를 설치할 수도 있습니다.

```text
/plugin marketplace add wjgoarxiv/litfamily
/plugin install litclaude@litfamily
```

LitClaude는 두 경로 가운데 하나만 골라 계속 쓰세요. 같은 플러그인이 두 번 켜지는 일을 막을 수 있습니다. 마켓플레이스로는 플러그인 자체만 설치되고, 선택 사항인 상태 표시줄과 호스트 설정은 npm 설치 프로그램이 맡습니다. 자세한 내용은 [마켓플레이스 안내](docs/marketplaces.md)에 있습니다.

### 설치한 다음에는

- **Claude Code** — [LitClaude](https://github.com/wjgoarxiv/litclaude): 프로젝트 대화에서 `lit`으로 요청.
- **Hermes Agent** — [LitHermes](https://github.com/wjgoarxiv/lithermes): Hermes CLI나 게이트웨이를 다시 시작하고, 플러그인과 스킬이 불러와졌는지 확인한 뒤 `lit`으로 요청.
- **Codex CLI** — [LitCodex](https://github.com/wjgoarxiv/litcodex): 프로젝트 대화에서 `lit`으로 요청.
- **OpenCode** — [LitOpenCode](https://github.com/wjgoarxiv/litopencode): OpenCode를 다시 시작하고 **Tab**을 눌러 `lit-loop` 에이전트를 고른 뒤 작업 요청.
- **Grok Build** — [LitGrok](https://github.com/wjgoarxiv/litgrok): 써볼 프로젝트 안에서 설치 명령을 실행하고(파일은 그 프로젝트의 `.grok/` 폴더에 들어갑니다), 훅 신뢰 설정을 확인한 뒤 `/litwork`로 요청.
- **Muse Code** — [LitMuse](https://github.com/wjgoarxiv/litmuse): 훅과 에이전트 권한을 승인하고 `doctor`로 확인한 뒤, Muse 프로젝트에서 `lit`으로 요청.
- **Antigravity CLI (`agy`)** — [LitGravity](https://github.com/wjgoarxiv/litgravity): `doctor`로 확인한 뒤 프로젝트에서 `lit`으로 요청. 승인한 계획은 `lit start plans/<slug>.md`로 실행.

> [!NOTE]
> **npm에 출시했습니다.** 일곱 제품 모두 npm `@litfamily` 스코프로 배포되어 있습니다. 버전과 출시 커밋은 [출시 상태](docs/release-status.md)에 있습니다.

같은 명령은 각 npm 페이지에서도 볼 수 있습니다: [`@litfamily/litclaude`](https://www.npmjs.com/package/@litfamily/litclaude) · [`@litfamily/lithermes`](https://www.npmjs.com/package/@litfamily/lithermes) · [`@litfamily/litcodex`](https://www.npmjs.com/package/@litfamily/litcodex) · [`@litfamily/litopencode`](https://www.npmjs.com/package/@litfamily/litopencode) · [`@litfamily/litgrok`](https://www.npmjs.com/package/@litfamily/litgrok) · [`@litfamily/litmuse`](https://www.npmjs.com/package/@litfamily/litmuse) · [`@litfamily/litgravity`](https://www.npmjs.com/package/@litfamily/litgravity). 허브에는 공통 설치기가 없습니다. 호스트 설정, 로그인, 설치 중 선택 항목과 제거 방법은 제품마다 다릅니다.

## 이런 걸 만들 수 있어요

LitFamily 제품이 직접 발표자료나 보고서를 만들지는 않습니다. 대신 에이전트가 일하는 동안 보여 주는 화면과, 자리를 비웠다 돌아왔을 때 보게 되는 내용이 달라집니다. 이 절 앞부분의 그림은 모두 제품이 직접 그린 화면으로, 버려도 되는 프로젝트에서 설치 프로그램, 훅, 카드나 상태 표시줄, lit-adhd 수집기를 돌려 담았습니다. 마지막 부분은 LitFamily 확장이 만든 파일입니다. 확장은 필요할 때 제품 옆에 따로 설치합니다.

### 제품마다 직접 그리는 화면

호스트마다 제품이 그릴 수 있는 자리가 다르기 때문에, 작업을 보여 주는 방식도 제품마다 다릅니다. 프롬프트 아래에 카드를 두는 제품도 있고, 상태 표시줄이나 별도 창을 쓰는 제품도 있습니다. 호스트가 훅 문구를 화면에 띄우지 않으면 제품이 목록을 모델에게 넘기고, 모델이 그 목록을 다시 알려 줍니다.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/claude-inbox.webp" width="400" alt="Claude Code의 작업 끝 목록. start-work가 사용자 답을 기다리고, 대기 중인 4번 행(0.3.1로 올리고 태그 달고 배포), 보류된 단계 네 개 npm version patch, git tag v0.3.1, npm publish --access public, git push origin main --tags, 그리고 답 lit approve x, lit deny, lit skip-row, lit pause가 보인다." /><br /><b>LitClaude</b> · 작업 끝 목록<br /><sub>계획대로 돌던 작업이 버전 올리기, 태그, 배포, 푸시를 실행하지 않고 보류해 두었다가, 정리할 답과 함께 목록 하나로 건넵니다.</sub></td><td width="50%" valign="top"><img src="assets/showcase/codex-hud.webp" width="400" alt="litcodex hud라는 제목의 터미널 창에 뜬 LitCodex 카드. interview와 plan에 체크, work 2/5 진행 중, 다음 작업 Handle escaped quotes inside a quoted field, 도우미 레인 두 개 실행 중, Bash 단계, context 23%, 5h 31%, 1w 58%, main 브랜치, 픽셀 석양이 있다." /><br /><b>LitCodex</b> · 별도 창의 카드<br /><sub><code>litcodex hud</code>가 계획 단계, 다음 작업, 도우미 레인 두 개, 컨텍스트와 사용량 게이지를 그립니다.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/hermes-goal-card.webp" width="400" alt="/lit-loop 뒤의 LitHermes 목표 카드. PLAN, RUNS, REVIEW에 체크, GATE 진행 중, proof 2/3과 아직 pending인 다음 기준 C003, 목표 Keep commas inside quoted CSV fields, 체크된 실행 R001, gate CLOSED가 보인다." /><br /><b>LitHermes</b> · 목표와 관문<br /><sub>기준마다 서명된 테스트 실행이 붙어야 완료가 됩니다. 여기서는 셋 중 둘만 증명되어 관문이 아직 닫혀 있습니다.</sub></td><td width="50%" valign="top"><img src="assets/showcase/opencode-card-lanes.webp" width="400" alt="작업 중인 LitOpenCode LIT 카드. work 단계의 단계 표시, 세 작업 중 첫 번째와 다음 작업 이름, 레인 세 개(둘은 실행 중, 하나는 완료), context 23%, 5h 31%, 1w 58% 사용량, 석양이 있다." /><br /><b>LitOpenCode</b> · 프롬프트 아래 카드<br /><sub>단계 표시, 지금 작업과 다음 작업, 레인 세 개와 각 상태, 컨텍스트와 사용량 게이지를 보여 줍니다.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/grok-status-line.webp" width="400" alt="Grok Build 세션의 LitGrok 상태 카드. 위 테두리에 LIT 표시와 litwork, plan에 체크하고 work 3/7이 켜진 단계 지도, 다음 작업 이름, litwork 스킬과 통과한 테스트, 에이전트 두 개, 아래 테두리의 컨텍스트·모델·브랜치, 별과 함께 반쯤 잠긴 해가 있다." /><br /><b>LitGrok</b> · 상태 표시줄<br /><sub>프롬프트 아래 테두리 카드에 작업 게이지와 다음 작업, 통과한 테스트, 에이전트 두 개, 지금 도는 도구가 나옵니다.</sub></td><td width="50%" valign="top"><img src="assets/showcase/muse-install.webp" width="400" alt="LitMuse 설치 질문. LIT 1/2 표시 아래 Approvals [y/N]. Muse는 승인한 플러그인 훅과 에이전트만 실행하며, Yes는 21개(훅 10개, 에이전트 11개)를 지금 승인하고 No는 나중에 쓸 명령을 출력한다. Yes와 No 버튼이 있고 No가 기본값이다." /><br /><b>LitMuse</b> · 설치하고 한 번 승인<br /><sub>Muse는 승인한 플러그인 훅과 에이전트만 실행하므로, 설치 프로그램이 한 번만 묻고 기본값은 No입니다.</sub></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/gravity-adhd-ko.webp" width="400" alt="agy 창에서 lit adhd를 한국어로 실행한 화면. 처음 봄, 지금 할 일, 입력, 이유, 읽음 2/2 세션 줄이 보인다." /><br /><b>LitGravity</b> · 쉬었다 돌아왔을 때<br /><code>lit adhd</code><br /><sub>지금 할 일 하나와 무엇을 입력할지, 그 이유를 알려 줍니다. 쓰는 언어로 답합니다.</sub></td><td width="50%" valign="top"></td></tr>
</table>

### 흐름 놓치지 않기

워크플로 두 개와 도우미 세 개가 함께 돌면 LIT 카드가 프롬프트 아래에 그 흐름을 줄로 그립니다. 정신없던 하루 끝에 <code>lit adhd</code>를 치면 무엇을 물었고, 무엇이 끝났고, 무엇이 멈춰 있고, 다음은 무엇인지 한 장으로 정리해 줍니다. 이어서 <code>go</code>를 치면 열려 있는 계획 하나를 이어서 시작합니다.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/card-threads.webp" width="400" alt="스레드 줄이 보이는 LIT 카드. GREEN 2/5에서 멈춘 lit-loop, 그 아래 3/6으로 도는 start-work, executor, librarian-researcher, lit-verifier 레인으로 갈라지는 줄이 있다." /><br /><b>LIT card</b> · 스레드 줄<br /><sub>카드 렌더러가 직접 그린 화면입니다. GREEN에서 멈춘 lit-loop 아래로 start-work가 돌고, 레인 세 개가 나란히 움직입니다.</sub></td><td width="50%" valign="top"><img src="assets/showcase/adhd-brief.webp" width="400" alt="lit-adhd 브리핑이 뜬 터미널. 세션 네 개와 다음 단계를 담은 첫 줄, 세션마다 마지막 요청과 끝낸 일, 커밋을 적은 카드, 커밋 두 개와 0/6인 clamp 계획이 있는 로드맵, 상자에 담긴 추천 다음 단계가 나오고 아래에 무지개색 REWIND 카드가 있다." /><br /><b>lit-adhd</b> · 정리 브리핑<br /><code>lit adhd</code></td></tr>
<tr><td width="50%" valign="top"><img src="assets/showcase/adhd-go.webp" width="400" alt="go를 친 뒤의 터미널. start-work가 열린 clamp 계획을 실행하고 테스트가 통과하며 카드에는 review 단계의 start-work가 보인다." /><br /><b>lit-adhd</b> · go로 이어 가기<br /><code>go</code></td></tr>
</table>

### 남의 기법 배워 오기

글, 게시물, PDF, 저장소를 <code>lit hijack</code>에 주고 내 스킬 이름을 적으면 됩니다. 출처마다 어디서 왔고 라이선스가 무엇을 허락하는지 적고, 자기 말로 사양을 쓴 뒤 격리된 곳에서 구현합니다. 같은 미공개 프롬프트로 이전 스킬과 새 스킬을 돌려 보고, 마지막에 이식 보고서를 남깁니다.

<table>
<tr><td width="50%" valign="top"><img src="assets/showcase/hijack-report.webp" width="400" alt="이식 보고서. 가져온 기법 다섯 개와 비교 결과(새 스킬 2/2, 이전 스킬 0/2), 이유를 단 남긴 기법 여섯 개, 출처를 아이디어만으로 표시한 출처 표, 노출·출처 표기·재검토 절이 있다." /><br /><b>lit-hijack</b> · 이식 보고서<br /><code>lit hijack https://x.com/… into .claude/skills/promo-brief</code></td><td width="50%" valign="top"><img src="assets/showcase/hijack-ab.webp" width="400" alt="프로모 브리프 네 개를 나란히 놓은 한눈 보기. 이전 스킬 두 개, 새 스킬 두 개이며 새 브리프에는 핵심 한 줄, 실제 자료, 시간 붙은 장면, 거절 조건 절이 있다." /><br /><b>lit-hijack</b> · 이전 스킬과 새 스킬<br /><sub>증거 화면입니다. 같은 프롬프트로 이전 스킬 두 번, 새 스킬 두 번을 돌려 나란히 놓았습니다. 이전 브리프는 없는 제품 기능을 지어내고, 새 브리프는 대신 묻습니다.</sub></td></tr>
</table>

### 확장 묶음으로 만든 파일

아래 그림은 제품 화면 대신 파일을 보여 줍니다. 이 파일은 따로 떨어진 저장소 [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills)에 있는 LitFamily 확장이 만듭니다. 2026-11-10에 제품을 가볍게 두려고 스킬을 그쪽으로 옮겼고, 필요한 묶음만 골라 설치하면 됩니다. 제품마다 원래 스킬 이름으로 짧은 안내를 남겨 두었습니다. 발표자료를 부탁하면 그 안내가 쓰는 제품 옆에 확장을 설치하는 명령 한 줄을 알려 줍니다. Claude Code에서는 묶음마다 플러그인 하나를 설치하고, 다른 에이전트는 자기에게 맞춘 폴더 하나를 복사하거나, `<제품> extensions install <묶음>`에 복사를 맡깁니다. 확장은 LitFamily 제품 없이도 돌아갑니다. 이런 파일을 만들려면 [확장 묶음을 설치하세요](https://github.com/wjgoarxiv/wjgoarxiv-skills/blob/main/README_ko-KR.md#빠른-시작).

| 무엇 | 지금 받는 곳 |
|---|---|
| `lit-pptx`(발표자료) | `decks` 확장 |
| `lit-docx`(워드 문서) | `documents` 확장 |
| `lit-diagram-drawer`, `lit-schematic`(P&ID, 실험 장치도, 컷어웨이), `lit-scientific-visualization` | `figures` 확장 |
| `frontend-ui-ux`, 만든 화면을 점검하는 `visual-qa` | `design` 확장 |
| `lit-typographic-motion`, `readme-studio` | `video-covers` 확장 |

<table>
<tr><td width="25%" valign="top"><img src="assets/showcase/pid-column.webp" width="200" alt="증류탑 탑정부 P&amp;ID. 증류탑, 셸앤튜브 응축기, 환류 드럼, 환류 펌프 두 대, ISA 계기 기호가 있고 오른쪽에 범례, 아래에 표제란이 있다." /><br /><b>lit-schematic</b> · P&amp;ID</td><td width="25%" valign="top"><img src="assets/showcase/deck-newsroom.webp" width="200" alt="뉴스룸 스타일 10장 덱의 한눈 보기. 검은 마스트헤드 띠, 주황색 데이터 계열, 막대·선 차트와 큰 숫자가 보인다." /><br /><b>lit-pptx</b> · 뉴스룸 덱</td><td width="25%" valign="top"><img src="assets/showcase/docx-report.webp" width="200" alt="한국어 운영 결과 보고서 세 쪽. 첫 쪽에 핵심 수치 세 개와 승인 요청 상자가 있고, 이어지는 쪽에는 괘선 표와 번호 붙은 절이 있다." /><br /><b>lit-docx</b> · 한국어 보고서</td><td width="25%" valign="top"><img src="assets/showcase/ui-dashboard.webp" width="200" alt="Coldline 운영 대시보드. 수치 카드 네 장, 지금 표시가 있는 계획 대비 배송 막대 차트, 온도 이탈 목록이 있다." /><br /><b>frontend-ui-ux</b> · 대시보드</td></tr>
</table>

## 실제 화면

<!-- demo-gif -->
<p align="center"><img src="assets/showcase/codex-activation.webp" width="548" alt="Codex 터미널 창. 프롬프트 lit loop make the CSV parser keep commas inside quoted fields 다음에 LIT 마크, LIT IGNITED · lit-loop 줄, 목표 질문 Set goal for this lit-loop: /goal npm test exits 0 and this is done (yes / no)와 답마다 하는 일이 나오고, 이어서 LIT 카드가 interview와 plan에 체크, work 2/5 진행 중, 계획의 행 셋(끝남, 진행 중, 대기)을 보여 준다." /></p>

Codex CLI 세션에서 LitCodex가 동작하는 모습입니다. `lit`으로 시작한 요청마다 LIT 마크와 그 요청을 맡은 작업 흐름의 이름이 함께 나오기 때문에, 지금 어떤 모드가 돌고 있는지 한눈에 알 수 있습니다. 테스트 명령이 있는 프로젝트에서는 한 단어로 받아들일 수 있는 목표도 제안하고, 그 아래 카드에 계획의 행을 보여 줍니다. 다른 제품은 각 호스트에 맞는 방식으로 시작을 알리며, 제품별 화면은 각 README에서 볼 수 있습니다.

## 빠른 시작

제품이 활성화됐는지 확인한 뒤, 빈 프로젝트에서 작은 작업 하나를 맡겨보세요. 외부 데이터나 의존성 설치 없이 시작할 수 있는 예제입니다.

```text
lit 외부 의존성 없이 HTML 파일 하나로 할 일 목록을 만들어줘.
추가·완료·삭제 동작을 구현하고, 확인한 내용과 다음 행동을 남겨줘.
```

**Grok Build**에서는 명시적인 스킬 경로로 시작합니다.

```text
/litwork 외부 의존성 없이 HTML 파일 하나로 할 일 목록을 만들어줘.
추가·완료·삭제 동작을 구현하고, 확인한 내용과 다음 행동을 남겨줘.
```

결과물을 직접 열어 항목을 추가하고, 완료하고, 삭제해보세요. 에이전트에게 무엇을 확인했고 무엇이 남았는지 물어보세요. 브라우저를 사용할 수 없다면 파일을 만들었다는 사실만으로 화면과 동작을 확인했다고 할 수 없습니다. 로고나 활성화 문구는 작업 흐름에 들어왔다는 표시입니다. 작업이 끝났는지는 따로 확인해야 합니다.

## 주요 기능

불씨를 건네받았다. 이제, 당신의 작업에 옮길 차례다.

고치고 싶은 버그 하나. 만들고 싶은 화면 하나. 끝내고 싶은 프로젝트 하나.

시작은 짧은 한 줄이면 됩니다. 어려운 건 그다음입니다. 대화가 길어지고 세션이 바뀌면, 어디까지 했는지부터 다시 짚어야 합니다. 어떤 결정을 내렸는지, 무엇을 확인했는지, 다음에는 무엇을 해야 하는지.

**LIT은 그 불씨를 남깁니다.** 목표와 계획, 확인한 결과, 다음에 할 일을 프로젝트에 기록합니다. 다음 세션에서 그 기록을 읽고 작업을 이어갈 수 있도록. 쓰던 도구에 맞는 LIT 하나면 됩니다.

### 공통 작업 흐름

```text
계획하기 → 만들기 → 확인하기 → 다음 작업에 건네기
```

| 단계 | 남길 내용 |
|---|---|
| **계획** | 원하는 결과, 제약, 동작을 확인할 기준 |
| **구현** | 현재 프로젝트에 필요한 변경 |
| **검증** | 실행한 검사, 결과, 아직 확인하지 못한 부분 |
| **인계** | 결정 사항, 관련 파일 경로, 다음 행동 |

세션을 마치기 전에 이 내용을 인수인계 기록으로 남겨달라고 요청하세요. 다음 세션에서는 저장한 기록의 경로를 알려주고, 읽은 뒤 작업을 이어달라고 요청하세요. 기록 위치와 재개 도구는 제품마다 다르므로 해당 안내를 따르세요.

“꺼지지 않는 불”은 프로그램이 끝없이 돌아간다는 뜻이 아닙니다. **세션이 끝나도, 이어갈 작업을 남긴다는 뜻입니다.**

### 긴 작업, 힌트, 노을 카드

**자리를 비운 사이에 긴 작업이 끝납니다.** 계획을 승인하고 점심을 먹으러 갔는데, 작업이 두 번째 줄에서 푸시를 물어보려고 멈춰 있으면 곤란합니다. 대부분의 제품에서 `start-work`는 이제 승인한 계획을 혼자 끝까지 진행합니다. 푸시나 배포처럼 혼자 해서는 안 되는 단계는 따로 보관해 두고 나머지를 계속합니다. 작업이 끝나면 기다리는 일을 한 목록으로 받습니다. `lit approve`는 보관한 단계를 실행하고, `lit deny`는 모두 버립니다. 다른 답은 각 제품 README에 있습니다. 두 호스트는 조금 다릅니다. Antigravity CLI는 훅이 셸 명령을 막을 방법을 주지 않아서 LitGravity가 모델에게 보관하라고 말할 뿐 강제하지는 못합니다. Hermes Agent에는 턴을 이어 가는 훅이 없어서 열린 작업은 다음 메시지를 보낼 때 이어집니다.

**`lit` 없이 쓴 프롬프트에도 힌트가 붙을 수 있습니다.** 작업 흐름은 시작하지 않지만, CSV로 그래프를 그려 달라는 요청처럼 어떤 스킬이 할 일이 분명하면 모델에게 맞을 만한 스킬과 "해당 없음"을 함께 알려 주고, 모델이 직접 고릅니다. 저절로 불러오는 것은 없고, 힌트 규칙은 따로 떼어 둔 프롬프트로 정확도 시험을 통과해야만 들어갑니다. 대부분의 제품에 있습니다. Grok Build는 훅으로 프롬프트에 글을 덧붙일 수 없어서, LitGrok은 그 판단을 프로젝트 규칙에 맡깁니다.

**설치 순서를 에이전트가 직접 읽을 수 있습니다.** 모든 설치 프로그램이 `install --agent`를 받습니다. 코딩 에이전트용으로 쓴 설치 안내를 출력할 뿐 아무것도 바꾸지 않습니다. [코딩 에이전트에게 설치 맡기기](#코딩-에이전트에게-설치-맡기기)에서 건넬 글이 바로 이것입니다. LitHermes는 같은 프롬프트를 설치 안내 문서에도 두었습니다.

**카드에 노을이 깔립니다.** 터미널이 보여 줄 수 있으면 각 제품의 상태 카드가 노을 모양으로 그려집니다. 어두운 트루컬러 터미널에서는 글자가 비워 둔 자리에 낮게 걸린 해가 들어갑니다. 그 밖의 환경에서는 평범한 카드가 나옵니다. 얼마나 움직이는지는 호스트마다 다릅니다. Antigravity CLI는 이벤트가 있을 때만 다시 그려서 그 사이에는 노을이 멈춰 있고, LitHermes는 멈춘 노을을 그리며, Codex CLI의 하단 노을은 직접 켜기 전까지 꺼져 있습니다.

## 명령과 훅

호스트에 맞는 제품 하나를 고르세요. Bare route를 지원하는 호스트에서는 프롬프트 끝에 `lit`을 붙이고, Grok Build에서는 `/litwork`를 사용합니다. `handoff`로 확인한 결과를 다음 세션에 건네고, 작업 전에는 `lit-plan`, 승인한 계획 실행에는 `/start-work`, 결과 검토에는 `/review-work`를 사용하세요. `litresearch`는 해당 제품이 제공할 때만 사용할 수 있습니다.

| 필요한 일 | 시작 경로 |
| --- | --- |
| 작업 루프 시작 | `lit` (또는 제품이 문서화한 명시적 경로) |
| 다음 작업 건네기 | `handoff` / `/lit-handoff` |
| 계획·실행·검토 | `lit-plan` → `/start-work` → `/review-work` |
| 출처 기반 조사 | 선택한 제품이 제공하는 경우 `litresearch` |

Antigravity CLI에서는 승인한 계획을 `lit start plans/<slug>.md`로 실행하세요.

## 문제 해결

기존 설정을 보관하고, 설치를 교체하기 전에 선택한 제품의 이전 안내를 읽으세요. 소유권 검사에서 설치를 거절하면 오류와 기존 파일을 보존하세요. 재시도를 위해 상태 파일부터 지우지 마세요.

각 제품 문서에 나온 진단·제거 방법을 사용하세요. **LitFamily 공통 `doctor`나 제거 명령은 없습니다.** 예를 들어 LitGrok은 자체 `litgrok doctor`와 `litgrok uninstall`을 쓰고, LitOpenCode는 문서의 수동 제거 절차를 따릅니다. 직접 수정한 파일이 어떻게 처리되는지 먼저 확인하세요.

문제가 생기면 [지원 안내](SUPPORT.md)에 따라 제품과 호스트 버전, 민감한 내용을 가린 명령, 예상한 동작과 실제 출력을 남겨주세요. 설치, 스킬 발견, 작업 완료는 각각 확인합니다. 공개, 파괴적 작업과 접근 권한 변경에는 프로젝트에서 요구하는 승인이 계속 필요합니다.

## 공식 패키지

아래 일곱 개가 LitFamily의 공식 빌드입니다. 모두 각자의 공개 저장소에서 `@litfamily` 범위로 npm에 배포되며, npm 출처 증명(provenance)이 패키지와 그것을 빌드한 GitHub Actions 실행을 이어 줍니다.

| 제품 | 호스트 | npm | 소스 |
| --- | --- | --- | --- |
| LitClaude | Claude Code | `@litfamily/litclaude` | [wjgoarxiv/litclaude](https://github.com/wjgoarxiv/litclaude) |
| LitCodex | Codex CLI | `@litfamily/litcodex` | [wjgoarxiv/litcodex](https://github.com/wjgoarxiv/litcodex) |
| LitOpenCode | OpenCode | `@litfamily/litopencode` | [wjgoarxiv/litopencode](https://github.com/wjgoarxiv/litopencode) |
| LitHermes | Hermes Agent | `@litfamily/lithermes` | [wjgoarxiv/lithermes](https://github.com/wjgoarxiv/lithermes) |
| LitGrok | Grok Build | `@litfamily/litgrok` | [wjgoarxiv/litgrok](https://github.com/wjgoarxiv/litgrok) |
| LitMuse | Muse Code | `@litfamily/litmuse` | [wjgoarxiv/litmuse](https://github.com/wjgoarxiv/litmuse) |
| LitGravity | Antigravity CLI | `@litfamily/litgravity` | [wjgoarxiv/litgravity](https://github.com/wjgoarxiv/litgravity) |

받은 패키지가 공식 빌드인지 확인하려면 npm에 출처 증명을 물어보세요. 공식 패키지는 SLSA 출처 증명 유형을 보여 줍니다.

```sh
npm view @litfamily/litclaude dist.attestations.provenance.predicateType
# https://slsa.dev/provenance/v1
```

예전에 쓰던 범위 없는 이름(`litclaude-ai`, `lithermes-ai`, `litcodex-ai`, `litopencode`, `litgrok-ai`)은 2026-09-16에 내렸습니다. 지금 그 이름으로 올라온 패키지는 저희 것이 아닙니다. LitFamily를 인용할 때는 저장소의 [CITATION.cff](CITATION.cff)(GitHub의 "Cite this repository")를 쓰세요. 제품들이 함께 쓰는 방법은 기술 보고서로 정리해 두었습니다: Go, W. (2026). *LitFamily Method: plan, prove, hand off. One workflow ported to seven coding-agent harnesses*. Zenodo. [doi:10.5281/zenodo.24052172](https://doi.org/10.5281/zenodo.24052172).

## 명예의 벽

LitFamily는 사람들이 서로 알려 주면서 자라요. LitClaude에서 `lit invite @<깃허브-아이디>`를 입력하면 누가 알려 줬는지 기록되고, 내 컴퓨터의 카드에 특별한 꾸밈이 열려요. 어디로도 아무것도 보내지 않아요. 여기에 이름을 올리고 싶다면 이 저장소 Discussions에 고정된 "누가 초대했나요?" 글에 "invited by @<깃허브-아이디>"라고 남겨 주세요. 초대한 사람은 직접 확인해서 올려요.

아직 등록된 사람은 없어요.

## 링크

### 문서

스킬 이름보다 하려는 작업을 먼저 고르세요. [전체 스킬 목록](docs/skills.md)에서 계획, 실행, 검토, 조사, 시각화, 영어와 한국어 문장 편집, Word와 PowerPoint 문서, 다이어그램, 짧은 영상, README 작성 기능과 각 호스트의 요구 사항을 살펴볼 수 있습니다. 제품마다 작업 자체를 돌리는 작은 핵심만 들어 있습니다. `lit` 활성화, `lit-loop`, `lit-plan`, `start-work`, `review-work`, `litgoal`, `lit-handoff`, `lit-humanizer` 같은 것들입니다. 최근 세션들을 읽고 각각 어디까지 왔는지와 다음에 할 일을 알려 주는 `lit-adhd`(또는 `lit-rewind`), 읽고 탐난 기법을 내 스킬로 옮겨 오는 `lit-hijack`도 이 핵심에 들어갑니다. 파일을 만드는 스킬(발표자료, 문서, 그림, 화면, 영상과 README 표지, Claude Code에서는 스프레드시트까지)은 따로 떨어진 확장 묶음 [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills)에 있습니다. 제품에는 `lit-pptx`나 `lit-schematic`처럼 원래 이름으로 짧은 안내만 남아 있고, 그 안내가 제품 옆에 확장을 설치하는 명령을 알려 줍니다. 이름이 같은 스킬이라도 다른 호스트에서 그대로 쓸 수 있는 것은 아닙니다.

실제 설치 위치, 진입점, 권한, 선택 도구와 제약은 위 일곱 제품의 README에 있습니다. 이 허브에서 필요한 제품과 문서를 찾을 수 있습니다. 제품 사이에 공통 실행 환경을 추가하지는 않습니다.

### 스킬과 기본 마켓플레이스

[전체 스킬 목록](docs/skills.md)은 모든 기본 스킬과 보조 문서를 실행 환경별로 분류합니다. 전체 네이티브 워크플로를 쓰려면 사용하는 에이전트에 맞는 제품을 설치하세요. 루트 `skills/`에는 독립 배포를 검토한 스킬을 제공하며, 현재 Grok Build용 `lit-humanizer` 전체 폴더의 파일 해시와 참조 경로를 확인했습니다. 다른 호스트용 변형은 목록의 제품명, 원본 경로와 커밋으로 추적할 수 있습니다.

[Claude 마켓플레이스와 Codex 연결](docs/marketplaces.md) · [브랜드 이미지와 라이선스](assets/brand/README.md) · [기여](CONTRIBUTING.md) · [보안](SECURITY.md) · [지원](SUPPORT.md) · [행동 규칙](CODE_OF_CONDUCT.md) · [개인정보](PRIVACY.md) · [상표](TRADEMARK.md) · [라이선스](LICENSE)

### LITFAMILY

<details>
<summary>추가 제품 안내와 편집 이미지</summary>

## 제품은 어떻게 연결되나요?

허브는 제품과 문서를 찾는 안내서입니다. 작업을 실행하지는 않습니다. 쓰는 호스트에 맞는 제품 하나를 고르면, 그 프로젝트 안에 계획과 작업 파일, 확인 결과, 인수인계 기록을 남깁니다. 기록 위치는 제품별 안내를 따릅니다.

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
    C --> CP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    H --> HP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    X --> XP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    O --> OP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    G --> GP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    M --> MP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
    A --> AP["해당 프로젝트: 계획 · 작업 · 확인 · 인계"]
```

일곱 제품 가운데 쓰는 도구에 맞는 하나를 고르세요. 공통 실행 환경이나 제품 사이의 의존성은 없습니다. 그림은 작업 흐름을 요약한 것이며, 실제 명령·권한·기록 형식은 각 호스트의 방식을 따릅니다.

### 제품 표지

제품마다 표지는 석양 모양의 상태 카드가 작업 도중에 멈춘 장면이고, 맨 아래 줄에서 그 제품 이름이 켜져 있습니다. 카드는 제품이 작업하는 동안 실제로 보여 주는 카드를 본떠 그렸기 때문에, 표지만 봐도 내 세션이 어떤 모습일지 알 수 있습니다. 쓰는 에이전트에 맞는 것을 고르세요.

<table>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litclaude"><img src="assets/brand/exports/claude-cover.webp" width="400" alt="LitClaude 표지: 석양 모양의 LIT 상태 카드에 작업 3/7의 start-work, 레인 하나는 돌고 둘은 대기, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 CLAUDE." /></a><br /><strong>LitClaude</strong> · Claude Code<br /><sub>작업 3/7의 start-work, 레인 하나는 돌고 둘은 대기</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litcodex"><img src="assets/brand/exports/codex-cover.webp" width="400" alt="LitCodex 표지: 석양 모양의 LIT 상태 카드에 litcodex hud 안에서 work 2/5의 start-work와 레인 세 개, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 CODEX." /></a><br /><strong>LitCodex</strong> · Codex CLI<br /><sub><code>litcodex hud</code> 안에서 work 2/5의 start-work와 레인 세 개</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/lithermes"><img src="assets/brand/exports/hermes-cover.webp" width="400" alt="LitHermes 표지: 석양 모양의 LIT 상태 카드에 proof 2/3에서 관문이 닫힌 lit-loop 목표, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 HERMES." /></a><br /><strong>LitHermes</strong> · Hermes Agent<br /><sub>proof 2/3에서 관문이 닫힌 lit-loop 목표</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litopencode"><img src="assets/brand/exports/opencode-cover.webp" width="400" alt="LitOpenCode 표지: 석양 모양의 LIT 상태 카드에 기준 다섯 개를 늘어놓은 criterion 2/5의 lit-loop, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 OPENCODE." /></a><br /><strong>LitOpenCode</strong> · OpenCode<br /><sub>기준 다섯 개를 늘어놓은 criterion 2/5의 lit-loop</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgrok"><img src="assets/brand/exports/grok-cover.webp" width="400" alt="LitGrok 표지: 석양 모양의 LIT 상태 카드에 에이전트 두 개와 통과한 테스트 12개가 보이는 work 3/7의 litwork, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 GROK." /></a><br /><strong>LitGrok</strong> · Grok Build<br /><sub>에이전트 두 개와 통과한 테스트 12개가 보이는 work 3/7의 litwork</sub></td><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litmuse"><img src="assets/brand/exports/muse-cover.webp" width="400" alt="LitMuse 표지: 석양 모양의 LIT 상태 카드에 litmuse status --card 안에서 작업 1/3의 start-work와 레인 두 개, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 MUSE." /></a><br /><strong>LitMuse</strong> · Muse Code<br /><sub><code>litmuse status --card</code> 안에서 작업 1/3의 start-work와 레인 두 개</sub></td></tr>
<tr><td width="50%" valign="top"><a href="https://github.com/wjgoarxiv/litgravity"><img src="assets/brand/exports/gravity-cover.webp" width="400" alt="LitGravity 표지: 석양 모양의 LIT 상태 카드에 마지막에 쓴 도구가 보이는 plan 1/3의 start-work, 지는 해 위의 LITFAMILY 글자, 맨 아래 제품 이름 줄에서 켜진 GRAVITY." /></a><br /><strong>LitGravity</strong> · Antigravity CLI<br /><sub>마지막에 쓴 도구가 보이는 plan 1/3의 start-work</sub></td><td width="50%" valign="top"></td></tr>
</table>

## 실제 시작 경로

선택한 제품과 호스트에서 지원하는 경로만 사용하세요. 호스트가 bare route를 지원하면 `lit`이 작업 루프를 시작하고, `handoff`는 확인한 결과와 다음 단계를 남기며, `lit-plan`은 승인할 작업 경로를 정리하고, `/start-work`는 승인한 계획을 실행하며, `/review-work`는 결과를 살핍니다. `litresearch`는 선택한 제품이 문서로 제공할 때만 사용할 수 있습니다. Grok Build는 명시적 진입점으로 `/litwork`를 문서화합니다. 각 경로에는 제품별 호스트 제약이 있습니다. 이 허브는 선택지를 안내할 뿐 경로를 실행하거나 runtime을 설치하지 않으며, 지원하지 않는 경로를 추가하지 않습니다.

## LIT 마크

아래 ASCII LIT 마크는 일반 글자라서 터미널이나 파일에 그대로 복사해 쓸 수 있습니다. 표지, 아이콘, 소셜 카드는 [브랜드 갤러리](assets/brand/gallery.html)에 모아 두었습니다.

<p align="center"><img src="assets/brand/readme/ascii-readme.svg" width="300" alt="LIT ASCII B mark" /></p>

<details>
<summary>Copy ASCII logo</summary>

```text
          ▄▖  ▄█▄
▗▄▄▖    ▄██▌  ▜█▛
▐██▌  ▄████████████▜▛
▐██▌ ▐█▀▀▀▀▀▀▀▀▀▀▀▀▘
▐██▌   ▄█▌█████████▌
▐██▌ ▄██▛▘  ▗▄▄  ▗
▐██▌▐█▛▘    ▐██  ▝▀
▐██▌▝       ▐██
▐██████▘    ▐██
▝▀▀▀▀▀      ▝▀▀
```

</details>

<p align="center">
<a href="docs/skills.md"><img src="assets/brand/readme/lucide-book-open.svg" width="16" alt="" /> Docs</a> &nbsp; <a href="LICENSE"><img src="assets/brand/readme/lucide-shield-check.svg" width="16" alt="" /> MIT</a>
</p>


</details>
