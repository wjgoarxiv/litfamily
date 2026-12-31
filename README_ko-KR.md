<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/exports/litfamily-cover-motion-still.webp" /><img src="assets/brand/exports/litfamily-cover-motion.webp" width="100%" alt="LitFamily 모션 커버: 석양 모양의 LIT 상태 카드. 어두운 바다 위로 줄무늬 해가 지는 그림 앞에 큰 픽셀 글자 LITFAMILY가 있고, 위쪽에 interview, plan, work, review, done 단계 표시와 모서리의 KEEP THE WORK LIT. 문구, 해 양옆에 아홉 호스트 Claude Code, Codex CLI, Hermes Agent, OpenCode, Grok Build, Muse Code, Antigravity, pi, oh-my-pi, 맨 아래 줄에 여덟 제품 이름이 있다." /></picture></p>
<p align="center"><a href="assets/brand/exports/litfamily-cover-motion-still.webp">정지 프레임 보기</a></p>

# LitFamily

**Keep the work lit.**

LitFamily는 AI 코딩 에이전트에 더해 쓰는 무료 추가 기능 모음입니다. 설치한 뒤 요청 앞에 `lit`을 붙이면, 에이전트가 무엇이 되어야 "끝난 것"인지 먼저 정하고, 코드를 고치고, 검사를 돌립니다. 마지막에는 무엇을 확인했고 무엇을 확인하지 못했는지 알려 줍니다.

아래 에이전트 가운데 하나를 이미 쓰고 있는 사람을 위해 만들었습니다. 에이전트마다 전용 제품이 있으니 내 것 하나만 설치하면 됩니다.

## 내 에이전트 고르기

| 쓰는 에이전트 | 맞는 제품 | 다음 |
| --- | --- | --- |
| Claude Code | [LitClaude](https://github.com/wjgoarxiv/litclaude) | [설치](#claude-code-litclaude) |
| Codex CLI | [LitCodex](https://github.com/wjgoarxiv/litcodex) | [설치](#codex-cli-litcodex) |
| OpenCode | [LitOpenCode](https://github.com/wjgoarxiv/litopencode) | [설치](#opencode-litopencode) |
| Hermes Agent | [LitHermes](https://github.com/wjgoarxiv/lithermes) | [설치](#hermes-agent-lithermes) |
| Grok Build | [LitGrok](https://github.com/wjgoarxiv/litgrok) | [설치](#grok-build-litgrok) |
| Muse Code | [LitMuse](https://github.com/wjgoarxiv/litmuse) | [설치](#muse-code-litmuse) |
| Antigravity CLI | [LitGravity](https://github.com/wjgoarxiv/litgravity) | [설치](#antigravity-cli-litgravity) |
| pi, oh-my-pi | [LitPi](https://github.com/wjgoarxiv/litpi) | [설치](#pi-oh-my-pi-litpi) |

**[설치](#설치) · [처음 써 보기](#처음-써-보기) · [좋아지는 점](#좋아지는-점) · [이런 화면을 봅니다](#이런-화면을-봅니다) · [에이전트마다 다른 점](#에이전트마다-다른-점) · [확장](#확장) · [English](README.md)**

## 설치

에이전트와 Node.js(npm 포함)가 있어야 합니다. Node.js 22.19 이상이면 모든 제품이 밝힌 조건에 맞습니다. 내 에이전트의 명령을 터미널에서 실행하고, 바로 아래에 적힌 일을 하면 됩니다.

먼저 살펴보고 싶으면 `--dry-run`을 붙이세요. 무엇이 바뀌는지 보여 주기만 하고 설치하지 않습니다. 지울 때는 `install` 자리에 `uninstall`을 씁니다. LitClaude라면 이렇게 합니다.

```sh
npx @litfamily/litclaude install --dry-run
npx @litfamily/litclaude uninstall
```

설치 프로그램은 짧은 질문을 몇 개 하고, Enter를 치면 고르게 되는 답을 표시해 둡니다. 발표자료, 문서, 영상을 만드는 추가 스킬도 설치할지 묻는데, Enter를 치면 넣지 않습니다. 나중에 더해도 됩니다.

### Claude Code: LitClaude

```sh
npx @litfamily/litclaude install
```

**그다음:** Claude Code를 종료했다가 다시 시작하세요. 따로 허용할 것은 없습니다.

### Codex CLI: LitCodex

```sh
npx @litfamily/litcodex install
```

**그다음:** Codex를 다시 시작하세요. LitCodex가 넣은 훅을 허용할지 묻습니다. 훅은 `lit`이라는 말을 알아듣게 해 주는 작은 자동 실행 스크립트입니다. 허용해 주세요. 그 전에는 `lit`을 입력해도 아무 일도 일어나지 않습니다.

### OpenCode: LitOpenCode

```sh
npx @litfamily/litopencode install
```

**그다음:** OpenCode를 다시 시작하세요. 처음부터 `lit-loop` 에이전트로 열립니다. 다른 이름이 보이면 `lit-loop`가 나올 때까지 **Tab**을 누르세요. OpenCode 1.18.29 이상 또는 OpenCode 2가 필요합니다.

### Hermes Agent: LitHermes

```sh
npx @litfamily/lithermes install
```

**그다음:** Hermes를 다시 시작하세요. 게이트웨이를 켜 두었다면 게이트웨이도 다시 시작합니다. Hermes Agent 0.21.3 이상이 필요합니다.

### Grok Build: LitGrok

사용할 프로젝트 폴더 안에서 실행하세요.

```sh
npx @litfamily/litgrok install
```

**그다음:** 프로젝트의 Git 루트에서 Grok Build를 다시 시작하고, `/hooks-trust`를 입력해 LitGrok 훅을 허용하세요. 그 전에도 스킬은 쓸 수 있지만, 긴 작업 중에 푸시를 막아 주는 장치가 없습니다.

### Muse Code: LitMuse

```sh
npx @litfamily/litmuse install
```

**설치 중에:** **Approvals**를 물으면 `y`를 누르세요. Enter만 치면 "아니요"가 됩니다. 허용하지 않으면 `lit`으로 시작하는 요청, 위험한 명령을 막는 장치, 인계 메모가 모두 꺼져 있습니다. 이미 "아니요"를 골랐다면 같은 명령을 한 번 더 실행하세요.

**그다음:** Muse를 종료했다가 다시 시작하세요.

### Antigravity CLI: LitGravity

```sh
npx @litfamily/litgravity install
```

**설치 중에:** LitGravity를 설치할지 물으면 `y`를 누르세요. Enter만 치면 "아니요"가 되어 아무것도 설치되지 않습니다.

**그다음:** `agy`가 열려 있으면 종료했다가 다시 시작하세요.

### pi, oh-my-pi: LitPi

```sh
npx @litfamily/litpi install
```

두 프로그램이 다 있으면 어느 쪽에 넣을지 묻습니다. Node.js 22.19 이상, git, bash가 필요합니다.

**그다음:** 프로그램을 종료했다가 다시 시작하고 `lit doctor`를 입력하세요. 빠진 것이 있으면 이름을 알려 줍니다.

[설치 자세히](docs/reference_ko-KR.md#설치-자세히) · [Claude Code 플러그인 마켓플레이스](docs/marketplaces.md)

<details>
<summary>코딩 에이전트에게 설치 맡기기</summary>

쓰고 있는 에이전트에게 아래 글을 붙여 넣으세요. 계획을 먼저 보여 주고 승인을 기다립니다.

```text
내가 쓰는 코딩 에이전트에 맞는 LitFamily 제품을 설치해 줘.
1. 어떤 에이전트용인지 모르겠으면 먼저 물어봐. Claude Code, Codex CLI, OpenCode, Hermes Agent, Grok Build, Muse Code, Antigravity CLI(agy), pi, oh-my-pi 중 하나야. 각각 맞는 제품은 LitClaude, LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse, LitGravity이고, pi와 oh-my-pi에는 둘 다 LitPi야.
2. 그 제품의 GitHub README(github.com/wjgoarxiv/<소문자 제품 이름>)를 열고, 코딩 에이전트용 설치 프롬프트를 따라 해. 공식 npm 패키지 @litfamily/<소문자 제품 이름>만 써.
3. 무엇이든 바꾸기 전에 계획을 먼저 보여 주고 내가 좋다고 할 때까지 기다려.
4. 설치가 끝나면 그 제품의 점검 명령(doctor 또는 status)을 돌리고, 무엇을 어디에 썼는지, 에이전트를 어떻게 다시 시작해야 불러오는지, 내가 직접 허용해야 하는 것은 무엇인지 알려 줘.
```

</details>

## 처음 써 보기

프로젝트에서 에이전트를 열고 평소처럼 부탁하되, 앞에 `lit`을 붙이세요.

```text
lit src/dates.js의 날짜 파싱 버그를 테스트와 함께 고쳐줘
```

에이전트가 버그를 고치고 테스트를 돌린 뒤, 무엇을 확인했고 무엇이 남았는지 짧게 알려 줍니다.

대부분은 아래 네 가지면 충분합니다.

| 입력 | 얻는 것 |
| --- | --- |
| `lit <할 일>` | 바뀐 코드, 돌린 검사, 남은 일 |
| `lit plan <할 일>` | 글로 쓴 계획. `yes`라고 답하면 작업을 시작합니다 |
| `handoff` | 오늘은 여기까지. 결정한 것과 다음 할 일을 파일로 남깁니다 |
| `lit now` | 다시 돌아왔을 때. 어디까지 왔고 지금 무엇을 하면 되는지 알려 줍니다 |

`handoff`는 네 제품에서 조금 다르게 입력합니다. LitMuse, LitGravity, LitPi에서는 `lit handoff`, LitHermes에서는 `/lit-handoff`라고 입력하세요.

`lit`을 붙이지 않은 요청에는 LitFamily 작업 흐름이 시작되지 않습니다. 다만 "지금 뭐 하면 돼?"처럼 어디까지 왔는지만 묻는 말에는 `lit now`와 같은 답이 나옵니다.

[제품마다 쓰는 말 전체](docs/reference_ko-KR.md#제품별-입력-방법)

## 좋아지는 점

### 1. 무엇을 확인했는지 알 수 있습니다

에이전트에게 기능을 하나 부탁했더니 끝났다고 합니다. 그런데 다음 날 보니 테스트는 한 번도 돌지 않았습니다. `lit`을 붙이면 돌린 검사와 그 결과, 아직 확인하지 못한 것을 마지막에 적어 줍니다. 그래도 결과물은 직접 한번 열어 보세요. 화면의 LIT 마크는 작업 흐름이 시작됐다는 표시일 뿐, 일이 제대로 끝났다는 증거는 아닙니다.

### 2. 자리를 비워도 계획대로 일합니다

`lit plan <할 일>`로 계획을 쓰게 하고 `yes`라고 답하세요. 에이전트가 아무것도 묻지 않고 계획을 따라 일합니다. 푸시, 배포, 태그, 버전 올리기는 하지 않고 남겨 둡니다. 계획에 적지 않은 커밋도 마찬가지입니다. 끝나면 한 것, 막힌 것과 그 이유, 직접 해야 할 것을 목록 하나로 보여 줍니다.

이런 단계를 얼마나 확실히 막는지는 에이전트마다 다릅니다. Antigravity CLI에서는 모델에게 하지 말라고 일러두는 것이 전부입니다. 자리를 비우기 전에 [다른 점](#에이전트마다-다른-점)을 확인하세요.

### 3. 파일을 되돌릴 수 있습니다

이렇게 계획대로 일할 때는 시작하기 전에 프로젝트 파일을 복사해 둡니다. 결과가 마음에 들지 않으면 마지막 보고서에 적힌 명령으로 되돌리세요. LitPi에서는 `lit undo`를 입력합니다.

비밀 정보가 든 파일, `node_modules`, 아주 큰 파일은 복사하지 않고, 이미 올린 푸시는 되돌릴 수 없습니다. 프로젝트는 git으로 관리하세요. git이 없으면 LitPi를 뺀 제품은 복사본을 만들지 못하고, 위험한 단계마다 먼저 허락을 구합니다.

### 4. 돌아와서 처음부터 설명하지 않아도 됩니다

인계 메모에 결정한 것과 다음 할 일이 남습니다. 새 세션에서 `lit now`를 입력하면 어디까지 왔는지와 지금 할 일 하나를 알려 줍니다. LitPi는 지금 연 프로젝트를, 다른 제품은 최근 세션들을 살펴봅니다.

### 모든 제품에 들어 있는 다른 기능

- 끝난 작업 검토하기
- 출처를 밝히며 조사하기
- 막연한 생각이 분명한 목표가 될 때까지 질문하기
- 계획을 실행하기 전에 약한 곳 찾아보기
- 아이디어를 내고 점수 매기기
- 영어와 한국어 글을 내 말투로 다듬기

[모든 제품의 스킬 목록](docs/skills.md) (영어)

## 이런 화면을 봅니다

예시 프로젝트로 찍은 실제 제품 화면입니다.

**일하는 동안에는** 카드가 지금 단계와 다음 작업, 함께 일하는 도우미를 보여 줍니다. 터미널 창을 하나 더 열어 띄운 LitCodex 카드입니다.

<p align="center"><img src="assets/showcase/codex-hud.webp" width="860" alt="litcodex hud라는 제목의 터미널 창에 뜬 LitCodex 카드. interview와 plan에 체크, work 2/5 진행 중, 다음 작업 Handle escaped quotes inside a quoted field, 도우미 둘 실행 중, context 23%, 5h 31%, 1w 58%, main 브랜치, 픽셀 석양이 있다." /></p>

**긴 작업이 끝나면** 보고서 하나가 나옵니다. LitClaude의 화면입니다. 맨 아래 명령을 터미널이 모른다고 하면 `litclaude-ai` 대신 `npx @litfamily/litclaude`라고 쓰세요.

<p align="center"><img src="assets/showcase/end-report.webp" width="860" alt="LitClaude의 작업 끝 보고서. start-work가 스스로 끝났고 답을 기다리는 것이 없다. 두 줄 중 한 줄을 끝냈고, 두 번째 작업은 release token이 필요해 막혔으며, git push origin main을 건너뛰었고, 되돌리는 명령 litclaude-ai start-work restore work-pics가 있다." /></p>

**돌아왔을 때는** 짧은 카드가 지금 할 일 하나를 알려 줍니다. LitGravity의 화면입니다. (그림 속 `lit adhd`는 `lit now`와 같은 명령입니다.)

<p align="center"><img src="assets/showcase/gravity-adhd-ko.webp" width="860" alt="agy 창에서 lit adhd를 한국어로 실행한 화면. 처음 봄, 지금 할 일, 입력, 이유, 읽음 2/2 세션 줄이 보인다." /></p>

[모든 제품의 화면](docs/reference_ko-KR.md#화면)

## 에이전트마다 다른 점

쓰는 말은 어디서나 거의 같습니다. 하지만 에이전트가 허락하는 만큼만 할 수 있어서, 제품마다 되는 일이 조금씩 다릅니다.

**긴 작업 중에 푸시를 누가 막나요?**

- LitClaude, LitOpenCode, LitHermes는 푸시를 막고 보고서에 적습니다.
- LitCodex, LitGrok, LitMuse도 똑같이 합니다. 단, 훅을 허용한 뒤부터입니다.
- LitPi는 푸시를 막고 대기 목록에 올립니다. `lit approve x`를 입력하면 실행합니다.
- LitGravity는 모델에게 하지 말라고 일러둘 수만 있습니다. Antigravity CLI가 명령을 막을 방법을 주지 않기 때문입니다. 자리를 지키거나 백업을 해 두세요.

**맡긴 작업이 끝까지 가나요?** Hermes Agent에서는 한 차례 답이 끝날 때 작업이 멈출 수 있습니다. 다음 메시지를 보내면 이어서 합니다.

**카드는 어디에 나오나요?**

- 처음부터 켜져 있음: LitClaude, LitOpenCode, LitPi. LitHermes는 `hermes --tui`에서 목표가 열려 있을 때 나옵니다.
- 창을 하나 더 열어서 봄: LitCodex는 `litcodex hud`, LitMuse는 `npx @litfamily/litmuse status --card --watch`.
- 설치할 때 켜야 함: LitGrok은 `--user --status-line`, LitGravity는 `--status-line`.

**인계 메모를 알아서 써 주나요?** LitCodex와 LitOpenCode는 대화가 모델이 읽을 수 있는 양의 40%까지 차면 자동 인계 메모를 씁니다. 다른 제품은 먼저 비율을 정해 주어야 합니다. LitGravity는 `lit` 작업이 있는 대화에서 답을 마칠 때마다 작은 메모도 남깁니다.

[전체 비교표와 답마다 붙인 출처](docs/reference_ko-KR.md#제품-비교)

## 확장

발표자료, 워드 보고서, 엑셀 파일, 그림, 웹 화면, 짧은 영상, 3D 장면은 [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills)에 있는 추가 스킬 17개가 만듭니다. 발표자료를 부탁하면 에이전트가 스킬을 설치할지 한 번 묻습니다. 좋다고 답하면 설치하고 발표자료를 만듭니다.

3D 스킬만 예외입니다. 3D를 부탁했을 때 설치할지 묻는 제품은 LitPi뿐입니다. 다른 제품에서는 설치 프로그램이 추가 스킬을 물을 때 `y`를 누르거나, 나중에 [참고 문서](docs/reference_ko-KR.md#확장-묶음으로-만든-파일)에 적힌 명령으로 더하세요. 그림으로 뽑으려면 Blender를 직접 설치해야 합니다.

## 더 알아보기

| 문서 | 내용 |
| --- | --- |
| [참고 문서](docs/reference_ko-KR.md) | 전체 비교표, 제품마다 쓰는 말과 화면, 긴 작업, 공식 패키지, 문제 해결 |
| [스킬 목록](docs/skills.md) | 모든 제품의 모든 스킬과 그 출처 (영어) |
| [출시 상태](docs/release-status.md) | 스킬 목록을 만들 때 쓴 버전과 커밋 (영어) |
| [마켓플레이스](docs/marketplaces.md) | LitClaude를 Claude Code 플러그인으로 설치하기, Codex 경로 (영어) |
| [브랜드 이미지](assets/brand/README.md) | 표지, 아이콘, 소셜 카드 (영어) |
| [기술 보고서](https://doi.org/10.5281/zenodo.24052172) | 제품들이 함께 쓰는 방법. 인용할 때는 [CITATION.cff](CITATION.cff)를 쓰세요 (영어) |

안내서, 설정, 제약은 각 제품 페이지에 있습니다.

<p align="center">
<img src="assets/brand/readme/badge-version.svg" alt="출시: npm" />
<img src="assets/brand/readme/badge-license.svg" alt="MIT license" />
<img src="assets/brand/readme/badge-family.svg" alt="Eight independent ports" />
<a href="https://doi.org/10.5281/zenodo.23964271"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.23964271.svg" alt="DOI 10.5281/zenodo.23964271" /></a>
</p>

<p align="center"><img src="assets/brand/readme/ascii-readme.svg" width="300" alt="LIT ASCII B 마크" /></p>

<details>
<summary>ASCII 로고 복사</summary>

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

## 기여와 라이선스

이 페이지에서 깨진 링크나 틀린 내용을 찾았다면 [기여 안내](CONTRIBUTING.md)부터 읽어 주세요. 제품 하나의 버그는 그 제품 저장소에 남기면 됩니다. 도움이 필요하면 [지원](SUPPORT.md)을 보고, 보안 문제는 [보안](SECURITY.md)에 적힌 방법으로 알려 주세요. [행동 강령](CODE_OF_CONDUCT.md)과 [개인정보 안내](PRIVACY.md)도 있습니다.

LitFamily는 [MIT 라이선스](LICENSE)로 배포하며, 이름과 로고는 [상표 정책](TRADEMARK.md)을 따릅니다. LitFamily는 독립 커뮤니티 프로젝트입니다. 아홉 에이전트를 만든 곳이 만든 것이 아니며, 그곳들과 제휴하지도 않았습니다. Muse Code를 만든 Meta도 마찬가지입니다.
