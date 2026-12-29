<p align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/exports/litfamily-cover-motion-still.webp" /><img src="assets/brand/exports/litfamily-cover-motion.webp" width="100%" alt="LitFamily 모션 커버: 석양 모양의 LIT 상태 카드. 어두운 바다 위로 줄무늬 해가 지는 그림 앞에 큰 픽셀 글자 LITFAMILY가 있고, 위쪽에 interview, plan, work, review, done 단계 표시와 모서리의 KEEP THE WORK LIT. 문구, 해 양옆에 아홉 호스트 Claude Code, Codex CLI, Hermes Agent, OpenCode, Grok Build, Muse Code, Antigravity, pi, oh-my-pi, 맨 아래 줄에 여덟 제품 이름이 있다." /></picture></p>
<p align="center"><a href="assets/brand/exports/litfamily-cover-motion-still.webp">정지 프레임 보기</a></p>

# LitFamily

**Keep the work lit.**

LitFamily는 AI 코딩 에이전트가 "다 됐어요"라고 말하기 전에 자기 작업을 직접 확인하게 하고, 다음 세션이 이어서 시작할 수 있도록 기록을 남기게 합니다. 모두 여덟 가지가 있고, 에이전트 아홉 개에서 쓸 수 있습니다. LitPi 하나가 pi와 oh-my-pi 두 곳에서 돌아가기 때문입니다. 쓰는 에이전트용 하나만 설치하면 됩니다.

<p align="center">
<img src="assets/brand/readme/badge-version.svg" alt="출시: npm" />
<img src="assets/brand/readme/badge-license.svg" alt="MIT license" />
<img src="assets/brand/readme/badge-family.svg" alt="Eight independent ports" />
<a href="https://doi.org/10.5281/zenodo.23964271"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.23964271.svg" alt="DOI 10.5281/zenodo.23964271" /></a>
</p>

에이전트에게 기능을 하나 부탁하면 코드를 쓰고 끝났다고 말합니다. 그런데 다음 날 보니 테스트는 한 번도 돌지 않았습니다. 새 세션을 열면 프로젝트 설명을 처음부터 다시 해야 합니다.

LitFamily를 쓰면 같은 요청 앞에 `lit`만 붙이면 됩니다. 에이전트는 이 작업에서 "끝났다"가 무슨 뜻인지 정하고, 코드를 고치고, 검사를 돌린 뒤, 무엇을 확인했고 무엇을 확인하지 못했는지 알려 줍니다. 작업을 멈출 때는 다음 세션이 읽을 기록을 남깁니다.

**[내 에이전트 고르기](#내-에이전트-고르기) · [처음 써 보기](#처음-써-보기) · [이런 화면을 봅니다](#이런-화면을-봅니다) · [확장](#확장) · [더 알아보기](#더-알아보기) · [English](README.md)**

## 내 에이전트 고르기

지금 쓰는 에이전트를 찾아 그 줄의 명령을 터미널에서 실행하세요. Node.js와 npm, 그리고 해당 에이전트가 있으면 됩니다.

| 쓰는 에이전트 | 설치 | 제품 페이지 |
| --- | --- | --- |
| Claude Code | `npx @litfamily/litclaude install` | [LitClaude](https://github.com/wjgoarxiv/litclaude) |
| Codex CLI | `npx @litfamily/litcodex install` | [LitCodex](https://github.com/wjgoarxiv/litcodex) |
| OpenCode | `npx @litfamily/litopencode install` | [LitOpenCode](https://github.com/wjgoarxiv/litopencode) |
| Hermes Agent | `npx @litfamily/lithermes install` | [LitHermes](https://github.com/wjgoarxiv/lithermes) |
| Grok Build | `npx @litfamily/litgrok install` | [LitGrok](https://github.com/wjgoarxiv/litgrok) |
| Muse Code | `npx @litfamily/litmuse install` | [LitMuse](https://github.com/wjgoarxiv/litmuse) |
| Antigravity CLI (`agy`) | `npx @litfamily/litgravity install` | [LitGravity](https://github.com/wjgoarxiv/litgravity) |
| pi, oh-my-pi | `npx @litfamily/litpi install` | [LitPi](https://github.com/wjgoarxiv/litpi) |

설치 프로그램은 짧은 질문을 몇 개 하고, 질문마다 기본값을 표시해 둡니다. 먼저 보고 싶다면 `--dry-run`을 붙이세요. 무엇이 바뀌는지만 보여 주고 설치하지는 않습니다. pi와 oh-my-pi를 둘 다 쓴다면 LitPi가 양쪽에 모두 넣을지, 한쪽에만 넣을지 묻습니다. 설치가 끝나면 에이전트를 다시 시작하세요.

네 에이전트는 직접 해야 할 일이 하나씩 더 있습니다.

- **Codex CLI**: 처음 열 때 LitCodex 훅을 검토하라고 묻습니다. 승인하면 됩니다.
- **OpenCode**: **Tab**을 눌러 `lit-loop` 에이전트를 고릅니다.
- **Grok Build**: 프로젝트 폴더 안에서 설치 명령을 실행한 뒤 `/hooks-trust`에서 훅을 신뢰하도록 설정합니다.
- **Muse Code**: 승인한 훅과 에이전트만 실행합니다. 설치 프로그램이 한 번 묻습니다.

[Node.js 버전, 설치 점검과 제거](docs/reference_ko-KR.md#설치-자세히) · [Claude Code 플러그인 마켓플레이스](docs/marketplaces.md)

<details>
<summary>코딩 에이전트에게 설치 맡기기</summary>

쓰고 있는 에이전트에게 아래 글을 붙여 넣으세요. 계획을 먼저 보여 주고 승인을 기다립니다.

```text
내가 쓰는 코딩 에이전트에 맞는 LitFamily 제품을 설치해 줘.
1. 어떤 에이전트용인지 모르겠으면 먼저 물어봐. Claude Code, Codex CLI, OpenCode, Hermes Agent, Grok Build, Muse Code, Antigravity CLI(agy), pi, oh-my-pi 중 하나야. 각각 맞는 제품은 LitClaude, LitCodex, LitOpenCode, LitHermes, LitGrok, LitMuse, LitGravity이고, pi와 oh-my-pi에는 둘 다 LitPi야.
2. 그 제품의 GitHub README(github.com/wjgoarxiv/<소문자 제품 이름>)를 열고, 코딩 에이전트용 설치 프롬프트를 따라 해. 공식 npm 패키지 @litfamily/<소문자 제품 이름>만 써.
3. 무엇이든 바꾸기 전에 계획을 먼저 보여 주고 내가 좋다고 할 때까지 기다려.
4. 설치가 끝나면 그 제품의 점검 명령(doctor 또는 status)을 돌리고, 무엇을 어디에 썼는지와 에이전트를 어떻게 다시 시작해야 불러오는지 알려 줘.
```

</details>

## 처음 써 보기

프로젝트에서 에이전트를 열고 평소처럼 부탁하되, 앞에 `lit`을 붙이세요.

```text
lit src/dates.js의 날짜 파싱 버그를 테스트와 함께 고쳐줘
```

에이전트가 버그를 고치고 테스트를 돌린 뒤, 무엇을 확인했고 무엇이 남았는지 짧게 알려 줍니다. `lit`을 붙이지 않은 요청에는 LitFamily 작업 흐름이 시작되지 않습니다.

대부분은 아래 네 가지면 충분하고, 어느 제품에서나 뜻이 같습니다.

| 하고 싶은 일 | 입력 | 얻는 것 |
| --- | --- | --- |
| 일을 끝내고 확인까지 | `lit <할 일>` | 바뀐 코드, 돌린 검사, 남은 일 |
| 만들기 전에 계획부터 | `lit plan <할 일>` | 글로 쓴 계획. 승인하기 전에는 코드를 고치지 않습니다 |
| 오늘은 여기까지 | `handoff` | 결정한 것과 다음 할 일을 적은 파일 |
| 돌아와서 이어 가기 | `lit now` | 어디까지 왔고 지금 무엇을 하면 되는지. `lit now detail`은 최근 세션 전체를 보여 줍니다 |

네 제품은 한 단어만 다르게 씁니다. LitHermes에서는 `/lit-handoff`, LitMuse, LitGravity, LitPi에서는 `lit handoff`라고 입력하세요. LitPi의 `lit now detail`은 지금 있는 프로젝트의 열린 계획을 보여 줍니다. [제품별 입력 방법과 큰 작업을 위한 전체 흐름](docs/reference_ko-KR.md#제품별-입력-방법)

## 이런 화면을 봅니다

제품마다 자기 에이전트 안에 화면을 그립니다. 아래 세 화면은 지어낸 프로젝트를 두고 제품의 코드가 직접 그린 것입니다.

**일하는 동안에는** 카드가 지금 단계와 다음 작업, 옆에서 도는 도우미를 보여 줍니다. 별도 터미널 창에 띄운 LitCodex 카드입니다.

<p align="center"><img src="assets/showcase/codex-hud.webp" width="860" alt="litcodex hud라는 제목의 터미널 창에 뜬 LitCodex 카드. interview와 plan에 체크, work 2/5 진행 중, 다음 작업 Handle escaped quotes inside a quoted field, 도우미 레인 두 개 실행 중, context 23%, 5h 31%, 1w 58%, main 브랜치, 픽셀 석양이 있다." /></p>

**긴 작업이 끝나면** 보고서 하나가 나옵니다. 계획을 승인하면 에이전트는 아무것도 묻지 않고 끝까지 진행합니다. 푸시, 배포, 태그는 사용자 몫으로 남겨 두고, 건너뛴 것과 막힌 것, 파일을 되돌리는 명령을 보고서에 적습니다. LitClaude의 화면입니다.

<p align="center"><img src="assets/showcase/end-report.webp" width="860" alt="LitClaude의 작업 끝 보고서. start-work가 스스로 끝났고 답을 기다리는 것이 없다. 두 줄 중 한 줄을 끝냈고, 두 번째 작업은 release token이 필요해 막혔으며, git push origin main을 건너뛰었고, 되돌리는 명령 litclaude-ai start-work restore work-pics가 있다." /></p>

**돌아왔을 때는** 새 세션에서 `lit now`를 치면 짧은 카드가 나옵니다. 그동안 바뀐 것, 지금 할 일 하나, 입력할 말입니다. LitClaude의 화면입니다. (그림 속 `lit adhd`는 같은 명령입니다.)

<p align="center"><img src="assets/showcase/adhd-verdict-ko.webp" width="860" alt="LitClaude의 lit adhd 카드. 09:10 이후 1개 끝남, 1개가 기다림. 지금 할 일은 payments-api에서 release-v2의 멈춘 단계를 승인하거나 취소하는 것이고, 입력은 lit approve, 이유와 안 했을 때의 결과, 읽음 2/2 세션이 이어진다." /></p>

[모든 제품의 화면](docs/reference_ko-KR.md#화면) · [에이전트마다 긴 작업이 도는 방식](docs/reference_ko-KR.md#긴-작업)

## 확장

발표자료, 워드 보고서, 엑셀 파일, 그림, 웹 화면, 짧은 영상은 [wjgoarxiv-skills](https://github.com/wjgoarxiv/wjgoarxiv-skills)에 있는 확장이 만듭니다. 미리 준비할 것은 없습니다. 발표자료를 부탁하면 에이전트가 확장을 설치할지 한 번 묻고, 좋다고 답하면 설치한 뒤 발표자료를 이어서 만듭니다.

[확장마다 만드는 것, 그림과 함께](docs/reference_ko-KR.md#확장-묶음으로-만든-파일)

## 더 알아보기

| 문서 | 내용 |
| --- | --- |
| [참고 문서](docs/reference_ko-KR.md) | 제품별 입력 방법과 화면, 긴 작업, 공식 패키지, 문제 해결, 명예의 벽 |
| [스킬 목록](docs/skills.md) | 모든 제품의 모든 스킬과 그 출처 (영어) |
| [출시 상태](docs/release-status.md) | 현재 버전과 출시 커밋 (영어) |
| [마켓플레이스](docs/marketplaces.md) | LitClaude를 Claude Code 플러그인으로 설치하기, Codex 경로 (영어) |
| [브랜드 이미지](assets/brand/README.md) | 표지, 아이콘, 소셜 카드 (영어) |
| [기술 보고서](https://doi.org/10.5281/zenodo.24052172) | 제품들이 함께 쓰는 방법. 인용할 때는 [CITATION.cff](CITATION.cff)를 쓰세요 (영어) |

제품마다 안내서, 설정, 제약은 각 제품 페이지에 있습니다.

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

LitFamily는 [MIT 라이선스](LICENSE)로 배포하며, 이름과 로고는 [상표 정책](TRADEMARK.md)을 따릅니다. LitMuse는 Meta와 제휴하지 않은 독립 커뮤니티 프로젝트입니다.
