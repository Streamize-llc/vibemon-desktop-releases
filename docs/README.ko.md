<div align="center">

<img src="readme/icon.png" width="112" alt="Vibemon 아이콘: 버터색 타일 위 검은 픽셀 슬라임">

# Vibemon

### 만들기만 하세요. 올릴 글은 Vibemon이 써 둬요.

**Claude Code**·**Codex**로 만드는 사람을 위한 오픈소스 보드이자 메뉴 막대 앱이에요.<br>
어느 세션이 나를 기다리는지 보여 주고, 일주일 치 작업을 내 AI가 **X**·**Threads** 초안으로 써 둬요.<br>
보고 싶은 게 더 있으면 한 줄로 말해서 내 박스를 만들어요.

<p>
<img src="https://img.shields.io/badge/macOS_13%2B-211E19?style=for-the-badge" alt="macOS 13 이상">
<img src="https://img.shields.io/badge/Windows_10_%C2%B7_11-211E19?style=for-the-badge" alt="Windows 10, 11">
<img src="https://img.shields.io/badge/Claude_Code_%C2%B7_Codex-211E19?style=for-the-badge" alt="Claude Code, Codex 지원">
<img src="https://img.shields.io/badge/X_%C2%B7_Threads-211E19?style=for-the-badge" alt="X, Threads 초안">
<br>
<img src="https://img.shields.io/badge/%EA%B8%80%EC%9D%80_%EB%82%B4_AI%EA%B0%80-FFDA61?style=for-the-badge" alt="글은 내 Claude Code나 Codex가">
<img src="https://img.shields.io/badge/%EA%B2%8C%EC%8B%9C%EB%8A%94_%EB%82%B4%EA%B0%80_%EC%A7%81%EC%A0%91-FFDA61?style=for-the-badge" alt="게시는 내가 직접">
<img src="https://img.shields.io/badge/%EC%98%A4%ED%94%88%EC%86%8C%EC%8A%A4_Apache--2.0-FFDA61?style=for-the-badge" alt="오픈소스, Apache License 2.0">
</p>

**[내려받기](https://updates.vibemon.dev)** · [바뀐 점](https://github.com/Streamize-llc/vibemon-desktop-releases/releases) · [동작 방식](#올릴-거리를-어떻게-알아채나요) · [개인정보](#개인정보-한눈에) · [자주 묻는 질문](#자주-묻는-질문) · [English](../README.md)

```sh
curl -fsSL https://vibemon.dev/desktop.sh | bash
```

<sub>macOS 13 이상. Windows는 위의 내려받기 링크를 쓰세요.</sub>

<br>

<img src="readme/ko/demo.png" width="100%" alt="터미널에서 에이전트가 일을 마치고, 메뉴 막대의 Vibemon 슬라임이 노랗게 바뀌며 1이 뜨고, 작은 창에 이번 주 글이 보이고, 그 글이 Threads에서 열린 뒤 한 사람에게 답할 차례가 되는 장면">

</div>

<br>

> [!NOTE]
> macOS·Windows 최신 버전은 [**updates.vibemon.dev**](https://updates.vibemon.dev)에서 받아요. 먼저 Google이나 휴대폰 앱에서 쓰는 계정으로 로그인해요. 로그인만으로는 아무것도 읽거나 보내지 않아요. 읽을 프로젝트는 내가 고르고, 보내는 기능은 하나씩 켤 때까지 꺼져 있어요.

## 왜 Vibemon인가요

만들면서 알리는 건 효과가 있지만, 바빠지면 제일 먼저 빠지는 일이에요. 이번 주에 세 가지를 고쳤는데 올린 글은 하나도 없어요. 글 쓰는 게 고치는 것보다 오래 걸리고, 금요일쯤엔 뭘 했는지도 기억이 안 나요.

에이전트가 이미 다 적어 뒀어요. Vibemon은 그걸 모아 읽히고, 올릴 거리가 생기면 알려 주고, 초안까지 써 둬요.

- **남이 읽을 만한 것만 골라요.** 새로 할 수 있게 된 것, 남들도 겪는 문제, 의외의 숫자나 배움이에요. 버튼을 옮기거나 코드를 정리한 일은 빼고, 없는 날은 없다고 말해요.
- **한 일에서 시작해요.** 초안마다 어떤 작업을 보고 썼는지 보여 주고, 기록에 없는 숫자가 든 글은 버려요. 말투를 바꾸거나 다시 쓰게 할 수 있어요.
- **한 주에 조금만 해요.** 글 하나 올리고, 같은 문제를 겪는 한 사람에게 답하고, 달린 답글을 봐요. 그러면 그 제품은 이번 주 끝이에요. 쉬는 주가 있어도 괜찮아요.
- **게시는 내가 해요.** 내가 누르지 않으면 아무것도 올라가지 않아요. 한 번 누르면 글이 채워진 X·Threads 글쓰기 창이 열리고, 게시는 거기서 직접 눌러요. Threads 계정을 연결하면 글과 계정, 시간을 확인한 뒤 앱에서 바로 올릴 수도 있어요.
- **새 습관이 필요 없어요.** 설치할 훅도, 기억해야 할 명령도 없어요. 하던 대로 코딩하면 돼요.

## 내 보드

<img src="readme/ko/board.png" width="100%" alt="내 보드: 이번 주에 올릴 글, 승인을 기다리는 세션, 프로젝트별 작업 시간, 초안, Claude Code와 Codex의 남은 한도, 출시까지 남은 단계">

첫 화면은 내가 고른 박스로 채우는 보드예요. 숫자는 모두 이 컴퓨터에서 세요.

- **누가 나를 기다리나.** 열려 있는 모든 Claude Code·Codex 창에서 승인이 필요하거나, 질문했거나, 자리를 비운 사이 끝난 세션을 보여 줘요.
- **마켓에서 더 골라요.** 하다 만 일, 프로젝트별 작업 시간, 남은 한도, 출시까지 할 일, 어제 한 일 정리, 고객 청구서, 에이전트들이 앉아 있는 픽셀 사무실까지 25개가 넘어요. 누르면 전체 화면으로 열리고, 놓기 전에 내 기록으로 먼저 볼 수 있어요.
- **직접 만들어요.** 보고 싶은 것을 말하면 내 Claude Code나 Codex가 그리고, 그림을 보고 고쳐요. 앱에서 해도 되고, 터미널에서 `vibemon`, Claude Code에서 `/vibemon`, Codex에서 `$vibemon` 뒤에 보고 싶은 것을 적어서 만들어도 돼요. 그릴 때는 지어낸 예시만 쓰고 내 기록은 보여 주지 않아요. 만든 박스는 인터넷이 막힌 틀 안에서만 돌아요.
- **휴대폰에서도 봐요.** 프로젝트의 동기화를 켜면 보드와 글, 기다리는 세션이 iPhone·Android의 VibeMon 앱에도 보여요.

## 혼자 코딩하지 않아요

<img src="readme/ko/near.png" width="100%" alt="라이브 코더: 지금 코딩하는 사람들과 각자 보이기로 고른 도시, 그중 한 사람과 나눈 이야기">

왼쪽 메뉴의 **라이브 코더**에는 지금 코딩하는 사람들이 보여요. 손을 흔들어 인사하고, 상대도 인사하면 그때부터 컴퓨터나 휴대폰에서 이야기해요. 도시까지, 나라만, 보이지 않기 중에서 내가 골라요. 프로젝트, 세션, 코드는 누구에게도 보이지 않아요.

## 세션에서 게시물까지

알리고 싶은 프로젝트를 고르세요. 어떤 제품이고 누가 쓰는지는 내가 고른 AI가 프로젝트의 설명 파일을 읽고 써 두니, 틀린 곳만 고치면 돼요. 그러면 제품마다 화면이 하나씩 생기고, 한 주에 할 일은 세 가지예요.

1. **글 하나 올리기.** 초안이 준비돼 있어요. 한 줄로 고쳐 달라고 하거나 직접 써도 돼요.
2. **한 사람에게 답하기.** 같은 문제를 겪는 사람을 찾는 검색을 열어 줘요. 그 사람 글을 붙여 넣으면 제품 이름을 꺼내지 않는 답글을 써 줘요.
3. **달린 답글 보기.** 올린 곳에 다시 가서 답한 사람에게 답해요.

새 버전을 내놓은 주에는 네이버 블로그, 디스콰이엇, GeekNews, Show HN, Product Hunt처럼 내가 더한 곳에 맞춘 글도 써 줘요.

초안마다 남이 왜 읽을지, 어떤 작업을 보고 썼는지, 무슨 그림을 붙이면 좋은지 함께 나와요. 별로라고 하면 비슷한 이야기는 다시 추천하지 않아요. 작업을 직접 골라 쓰게 하거나, 처음부터 내가 써도 돼요.

## 올릴 거리를 어떻게 알아채나요

```mermaid
flowchart LR
    S["Claude Code·Codex<br/>세션 파일"] --> R["고른 폴더만<br/>읽기"]
    R --> M["홈 경로·이메일·키<br/>가리기"]
    M --> N{"하루 한 번, 내 AI가 판단<br/>남이 관심 가질까?"}
    N -- 예 --> D["X·Threads 초안과<br/>알림 한 번"]
    N -- 아니요 --> Z["이번 주는<br/>쉬어도 돼요"]
    D --> P["X·Threads에서 열고<br/>올렸다고 알려 주기"]
```

1. **폴더 고르기.** 처음 실행하면 최근 Claude Code·Codex 세션이 있는 폴더를 보여 줘요. 대화 내용은 고른 폴더에서만, 읽기만 해요.
2. **가리기.** 홈 폴더 경로, 이메일, 비밀값처럼 생긴 문자열은 저장하기 전에 `[가림]`으로 바꿔요.
3. **일주일 읽기.** 동의하면 내가 고른 Claude Code나 Codex가 지난 7일의 요청과 보고된 결과를 읽어요. 새 작업이 있는 날에만 하루 한 번이고, 내 계정의 사용량을 조금 써요.
4. **고르고 쓰기.** 글감을 많아야 세 개, 초안까지 써서 주거나 없다고 답해요. Vibemon이 기록과 맞춰 본 뒤 보여 주고 한 번 알려요. 이번 주 글이 이미 준비됐거나 올라간 제품은 더 찾지 않아요.

## 기능

<table>
<tr>
<td width="50%" valign="top">

### ✍️ 세션에서 쓴 X·Threads 초안
X(280자)와 Threads(500자)에 바로 올릴 수 있는 글과, 같이 올리면 좋은 그림을 알려 줘요. 제목 카드나 전후 비교 카드는 PNG로 저장할 수 있어요. 사이트의 글쓰기 창에는 글만 넘어가요.

</td>
<td width="50%" valign="top">

### 🟡 올릴 때를 알려 주는 메뉴 막대
**⌘⇧Space** 또는 **Ctrl+Shift+Space**로 작은 창을 열어요. 대기 수는 응답이 필요한 세션만 세고 완료된 결과는 따로 보여 줘요. 항목을 누르면 그 대화의 요청과 결과를 확인하고 작업 맥락을 복사할 수 있어요. 지원되는 세션은 이어가기 명령도 복사할 수 있어요.

</td>
</tr>
<tr>
<td><img src="readme/ko/compose.png" alt="코딩 세션으로 쓴, 제품 하나의 이번 주 글"></td>
<td><img src="readme/ko/menubar.png" alt="macOS 메뉴 막대의 노란 Vibemon 슬라임과 1, 그 아래 이번 주 글이 담긴 작은 창"></td>
</tr>
<tr>
<td width="50%" valign="top">

### 🃏 올리고 싶은 주간 카드
한 주를 숫자로 담은 카드를 올릴 수 있어요. 개수만 담고, 코드·프롬프트·파일 이름은 절대 담지 않아요.

</td>
<td width="50%" valign="top">

### 📋 프로젝트마다 어디까지 했는지
프로젝트에서 최근 작업을 열면 에이전트가 보고한 내용, 실제 명령 기록, 확인이 필요한 부분이 보여요. 다음 할 일이 기록에 없으면 Vibemon의 제안임을 따로 표시해요.

</td>
</tr>
<tr>
<td><img src="readme/ko/card.png" alt="이번 주 프로젝트 수와 세션 수가 적힌 주간 카드"></td>
<td><img src="readme/ko/handoff.png" alt="Claude Code 세션으로 만든 프로젝트 하나의 인수인계"></td>
</tr>
</table>

**함께 들어 있는 것:** 색 팔레트 9가지, 활동 수와 주간 요약, 알림, 로그인할 때 실행, 일시정지, 7·30·90일 보관, 내보내기와 지우기, 스스로 설치되는 업데이트.

## 개인정보 한눈에

| | |
| --- | --- |
| **읽는 것** | 고른 폴더의 Claude Code·Codex 세션 파일(읽기 전용)과, 그 도구들이 열린 세션에 대해 알려 주는 상태. 로그인 파일이나 토큰, 설정이나 훅은 건드리지 않아요. |
| **남기는 것** | 가린 요약만 이 컴퓨터의 암호화 보관함에. 소스 코드, diff, 도구 출력, 파일 내용, 대화 전문은 남기지 않아요. |
| **보내는 것** | 작업에 관한 것은 기본으로 아무것도 보내지 않아요. 로그인, 새 버전 확인, 앱 자체의 오류 보고만 해요. **X에서 열기**·**Threads에서 열기**는 초안 글을 브라우저에 넘겨요. 글감 찾기는 지난 7일의 가린 요청과 결과를 내 Claude Code·Codex에 넘겨요. 글감 찾기, 휴대폰 동기화, 팀, 앱에서 바로 게시는 모두 켰을 때만 보내요. 배포나 별을 보여 주는 플러그인은 보드나 터미널에 띄워 둔 동안에만 내 `gh`와 `vercel`로 GitHub와 Vercel에 물어봐요. |
| **지우는 것** | 프로젝트를 빼면 그 요약도 같이 지워져요. 버튼 하나로 전부 지울 수 있어요. 원래 세션 파일은 건드리지 않아요. |

자세한 내용은 [PRIVACY.md](../PRIVACY.md)에 있어요.

## 설치

| 운영체제 | 파일 | 참고 |
| --- | --- | --- |
| **macOS 13 이상** (Apple Silicon, Intel) | `.dmg` | Developer ID 서명 + Apple 공증 |
| **Windows 10, 11** (x64) | `-setup.exe` | 현재 사용자에게만 설치, 관리자 권한 불필요. 처음에 경고가 한 번 뜨면 **추가 정보 → 실행** |

[**updates.vibemon.dev**](https://updates.vibemon.dev)에서 받아요. 그 뒤로는 6시간쯤마다 서명된 업데이트를 확인하고, 뒤에서 받아 두었다가 다시 시작하거나 종료할 때 설치해요. 환경설정 → 업데이트에서 끌 수 있어요.

Mac에서는 터미널에서 `curl -fsSL https://vibemon.dev/desktop.sh | bash`로도 설치할 수 있어요. [스크립트](https://vibemon.dev/desktop.sh)가 내 칩에 맞는 앱을 골라 SHA-256과 Developer ID 서명을 확인한 뒤, 비밀번호 없이 응용 프로그램 폴더에 넣어요. 끝나면 내 `gh`에 로그인된 모든 계정으로 이 저장소에 스타를 누를지 물어봐요. Enter는 예, `n`은 아니요예요.

## 자주 묻는 질문

<details>
<summary><b>알아서 게시하나요?</b></summary>

아니요. 내가 누르지 않으면 아무것도 올라가지 않아요. **X에서 열기**·**Threads에서 열기**는 그 사이트의 글쓰기 창을 글이 채워진 채 브라우저에서 열어 주고, 게시는 거기서 직접 눌러요. **SNS 연결**에서 Threads 계정을 연결하면 앱에서 바로 올리거나 예약할 수도 있어요. 글마다 계정, 글, 그림, 시간을 내가 확인해야 올라가요. X 계정 연결은 아직 열리지 않았어요.
</details>

<details>
<summary><b>무엇을 올릴 거리로 보나요?</b></summary>

사용자가 새로 할 수 있게 된 것, 남들도 겪는 문제와 푼 방법, 바깥 사람에게 의외인 숫자나 배움이에요. 정리 작업, 내부 화면, 테스트, 커밋은 아니에요. 올릴 게 없는 주도 있고, 그럴 땐 없다고 말해요.
</details>

<details>
<summary><b>커밋할 때마다 알림이 오나요?</b></summary>

아니요. 많아야 하루 한 번 찾아보고, 그 주 글이 준비되면 멈춰요. 글감이 있을 때만 한 번 알려요. 환경설정에서 알림을 끄거나, 메뉴 막대에서 Vibemon을 잠시 멈출 수도 있어요.
</details>

<details>
<summary><b>내 코드나 고객 정보가 글에 들어갈 수 있나요?</b></summary>

초안은 가린 요청과 결과로 써요. 소스 코드, diff, 파일 내용으로는 쓰지 않아요. 홈 폴더 경로, 이메일, 키처럼 생긴 문자열은 가리지만 모든 걸 잡아내는 필터는 없으니, 올리기 전에 꼭 읽어 보세요. 그래서 게시는 늘 내가 직접 해요.
</details>

<details>
<summary><b>그냥 Claude한테 글을 써 달라고 하면 되지 않나요?</b></summary>

그래도 돼요. 여기서도 글은 Claude나 Codex가 써요. Vibemon은 잊지 않고 물어보는 일과 한 주를 다시 설명하는 수고를 대신해요. 모든 세션의 작업을 모으고, 이미 올렸거나 거절한 이야기를 기억하고, 숫자를 기록과 맞춰 봐요.
</details>

<details>
<summary><b>AI나 내 토큰을 쓰나요?</b></summary>

동의한 뒤에만 써요. 이미 설치된 Claude Code나 Codex가 지난 7일의 가린 작업을 많아야 하루 한 번 읽어요. 내 계정으로, 도구를 끈 채 빈 폴더에서 돌아요. 켜지 않아도 나를 기다리는 세션과 프로젝트마다 어디까지 했는지는 볼 수 있고, 글은 직접 쓸 수 있어요. 넘기는 것은 [PRIVACY.md](../PRIVACY.md#ideas-and-drafts)에 모두 적혀 있어요.
</details>

<details>
<summary><b>Claude Code·Codex 설정을 바꾸나요?</b></summary>

한 가지만 바꿔요. 첫 설정을 마치면 `/vibemon`이라는 명령 하나와 `vibemon-plugin`이라는 연결 하나를 넣어서, 그 도구에서 바로 플러그인을 만들 수 있게 해요. 환경설정의 **Claude Code나 Codex에서 Vibemon 쓰기**를 끄면 둘 다 사라지고 다시 생기지 않아요. 훅을 추가하지도, 대신 승인하지도 않고, 그 도구들이 원래 남기는 것을 읽기만 해요. 앱을 지우기 전에 이 스위치를 먼저 꺼 주세요. 그냥 지우면 둘 다 남아요. 연결을 직접 지우려면 `claude mcp remove --scope user vibemon-plugin`이나 `codex mcp remove vibemon-plugin`을 쓰면 돼요.
</details>

<details>
<summary><b>Claude Code·Codex 세션은 어디서 찾나요?</b></summary>

그 도구들이 원래 쓰는 폴더예요. `~/.claude`, `~/.codex`(그리고 `~/.claude-*`, `~/.codex-*`, `~/.config/claude`), 또는 `CLAUDE_CONFIG_DIR`·`CODEX_HOME`이 가리키는 곳이요. 대화 내용은 고른 프로젝트 폴더에서만 읽어요.
</details>

<details>
<summary><b>어떤 언어를 지원하나요?</b></summary>

한국어와 영어예요. 환경설정에서 고르기 전까지는 시스템 언어를 따라요. 초안과 인수인계는 앱 언어로 쓰고, 나와 에이전트가 쓴 말은 쓴 그대로 둬요.
</details>

<details>
<summary><b>어디까지 오픈소스인가요?</b></summary>

데스크톱 앱 전부예요. Apache License 2.0으로 [Streamize-llc/vibemon](https://github.com/Streamize-llc/vibemon)에 있어요. 세션을 어떻게 읽고, 무엇을 가리고, 무엇을 남기고 보내는지 모두 확인할 수 있어요. 내 코딩 세션을 읽는 앱이라면 그래야 한다고 생각해요. 계정·동기화·팀·라이브 코더를 맡는 서버와 휴대폰 앱은 저장소에 없고, 직접 빌드한 앱은 그것 없이 돌아가요. 이름과 슬라임은 공식 앱에만 써요.
</details>

<details>
<summary><b>아직 안 된 건 뭔가요?</b></summary>

X 계정 연결과 마켓에 플러그인 올리기예요. 앱에 아직 쓸 수 없다고 표시되고, 준비될 때까지 아무 동작도 하지 않아요.
</details>

## 라이선스

코드는 [Apache License 2.0](https://github.com/Streamize-llc/vibemon/blob/main/LICENSE) 오픈소스예요. Vibemon 이름, 슬라임, 아이콘, 그림은 여기에 들지 않아요. [쓸 수 있는 범위](https://github.com/Streamize-llc/vibemon/blob/main/TRADEMARKS.md)를 확인하세요.

<div align="center">
<br>
<sub><a href="https://www.streamize.net">Streamize</a> · <a href="https://vibemon.dev">vibemon.dev</a></sub>
</div>
