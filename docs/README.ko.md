<div align="center">

<img src="readme/icon.png" width="112" alt="Vibemon 아이콘: 버터색 타일 위 검은 픽셀 슬라임">

# Vibemon

### 만들기만 하세요. 올릴 글은 Vibemon이 써 둬요.

**Claude Code**·**Codex**로 만들면서 작업을 알려야 하는 인디·1인 개발자를 위한 메뉴 막대 앱이에요.<br>
이 컴퓨터에 이미 있는 세션 기록을 읽고, 배포나 push처럼 올릴 거리가 생기면<br>
**X**·**Threads** 초안을 만들어 둬요. 읽어 보고, X나 Threads를 열고, 게시만 누르면 돼요.

<p>
<img src="https://img.shields.io/badge/macOS_13%2B-211E19?style=for-the-badge" alt="macOS 13 이상">
<img src="https://img.shields.io/badge/Windows_10_%C2%B7_11-211E19?style=for-the-badge" alt="Windows 10, 11">
<img src="https://img.shields.io/badge/Claude_Code_%C2%B7_Codex-211E19?style=for-the-badge" alt="Claude Code, Codex 지원">
<img src="https://img.shields.io/badge/X_%C2%B7_Threads-211E19?style=for-the-badge" alt="X, Threads 초안">
<br>
<img src="https://img.shields.io/badge/%EC%B4%88%EC%95%88%EC%9D%80_%EB%82%B4_%EC%BB%B4%ED%93%A8%ED%84%B0%EC%97%90%EC%84%9C-FFDA61?style=for-the-badge" alt="초안은 내 컴퓨터에서">
<img src="https://img.shields.io/badge/%EA%B2%8C%EC%8B%9C%EB%8A%94_%EB%82%B4%EA%B0%80_%EC%A7%81%EC%A0%91-FFDA61?style=for-the-badge" alt="게시는 내가 직접">
<img src="https://img.shields.io/badge/%EA%B3%84%EC%A0%95%C2%B7%ED%9B%85_%EC%97%86%EC%9D%B4-FFDA61?style=for-the-badge" alt="계정·훅 없이">
</p>

**[첫 빌드 알림 받기](https://github.com/Streamize-llc/vibemon-desktop-releases)** · [내려받기](https://updates.vibemon.dev) · [동작 방식](#올릴-거리를-어떻게-알아채나요) · [개인정보](#개인정보-한눈에) · [자주 묻는 질문](#자주-묻는-질문) · [English](../README.md)

<br>

<img src="readme/ko/demo.png" width="100%" alt="터미널에서 에이전트가 push하자 메뉴 막대의 Vibemon 슬라임이 노랗게 바뀌며 1이 뜨고, 메뉴 막대 창에 게시물 초안이 보이고, 초안이 X 글쓰기 창으로 열리는 장면">

</div>

<br>

> [!NOTE]
> Vibemon 0.2는 비공개 시험 중이에요. 서명된 macOS·Windows 설치 파일은 [**updates.vibemon.dev**](https://updates.vibemon.dev)에 올라올 예정이에요. 첫 빌드 소식을 받으려면 [릴리스 저장소](https://github.com/Streamize-llc/vibemon-desktop-releases)에서 **Watch → Custom → Releases**를 고르세요.

## 왜 Vibemon인가요

만들면서 알리는 건 효과가 있지만, 바빠지면 제일 먼저 빠지는 일이에요. 이번 주에 세 가지를 고쳤는데 올린 글은 하나도 없어요. 글 쓰는 게 고치는 것보다 오래 걸리고, 금요일쯤엔 뭘 했는지도 기억이 안 나요.

에이전트가 이미 다 적어 뒀어요. Vibemon은 그걸 읽고, 올릴 거리가 생기면 알려 주고, 초안까지 써 둬요.

- **때를 알아요.** 배포, push, 테스트 뒤 커밋이 보이면 메뉴 막대 슬라임이 노랗게 바뀌고 기다리는 초안 수를 보여 줘요.
- **한 일에서 시작해요.** 빈 화면이 아니라 세션 기록에서 초안을 써요. 말투를 바꾸거나, 내 Claude Code·Codex에 다시 쓰기를 맡길 수 있어요.
- **게시는 내가 해요.** 내가 누르지 않으면 아무것도 올라가지 않아요. 한 번 누르면 글이 채워진 X·Threads 글쓰기 창이 열리고, 게시는 거기서 직접 눌러요.
- **새 습관이 필요 없어요.** 플러그인도, 훅도, 기억해야 할 명령도 없어요. 하던 대로 코딩하면 돼요.

## 세션에서 게시물까지

데모 속 가상 프로젝트로 Vibemon이 기본 설정에서 쓴 X 초안이에요. AI 모델 없이 이 컴퓨터의 정해진 규칙으로 썼어요.

> 렌더링 시간 단축.
>
> 이미 변환한 프레임을 다시 쓰도록 바꿨어요. 같은 영상 한 편이 100초에서 57초로 줄었어요.
>
> 길이가 다른 영상은 아직 확인하지 못했어요.

일부러 담백하게 써요. 세션에 있는 것과 없는 것을 그대로 말해요. 내 말투에 가깝게 하고 싶으면 다른 말투(**평소 말투 · 짧게 · 개발 일지**)로 바꾸거나, 이 컴퓨터의 Claude Code·Codex에 다시 쓰기를 맡기세요. 어느 쪽이든 남보다 내가 먼저 읽어요.

## 올릴 거리를 어떻게 알아채나요

```mermaid
flowchart LR
    S["Claude Code·Codex<br/>세션 파일"] --> R["고른 폴더만<br/>읽기"]
    R --> M["홈 경로·이메일·키<br/>가리기"]
    M --> D["새 작업마다<br/>X·Threads 초안"]
    M --> N{"배포했거나<br/>테스트까지 마쳤나?"}
    N -- 예 --> Y["노란 슬라임과<br/>알림 한 번"]
    Y --> D
    D --> P["X·Threads에서 열기<br/>또는 복사"]
```

1. **폴더 고르기.** 처음 실행하면 최근 Claude Code·Codex 세션이 있는 폴더를 보여 줘요. 대화 내용은 고른 폴더에서만, 읽기만 해요.
2. **가리기.** 홈 폴더 경로, 이메일, 비밀값처럼 생긴 문자열은 저장하기 전에 `[가림]`으로 바꿔요.
3. **초안 쓰기.** 새 작업이 있는 프로젝트마다 X 초안과 Threads 초안을 이 컴퓨터의 정해진 규칙으로 써요.
4. **소식이 있을 때만 알리기.** 세션에 배포, 스토어 빌드, `git push`가 보이거나, 테스트를 돌린 뒤 6시간 안에 커밋하면 슬라임이 노랗게 바뀌고 옆에 기다리는 초안 수가 떠요. 알림도 한 번 와요: *framekit에 올릴 거리가 생겼어요*. 프로젝트마다 4시간에 한 번, 전체로는 1시간에 한 번까지만 알려요. 초안을 열면 꺼지고, 하루가 지나면 사라져요.

## 기능

<table>
<tr>
<td width="50%" valign="top">

### ✍️ 세션에서 쓴 X·Threads 초안
새 작업이 있는 프로젝트마다 추천이 하나씩 생기고, X(280자)와 Threads(500자)에 맞춘 초안이 따로 있어요. **말투 세 가지**를 되돌리기와 함께 바꿀 수 있고, 표지 이미지를 붙인 뒤 복사하거나 글이 채워진 X·Threads 글쓰기 창을 열 수 있어요.

</td>
<td width="50%" valign="top">

### 🟡 올릴 때를 알려 주는 메뉴 막대
에이전트가 일하면 슬라임이 통통 뛰고, 쉬면 자고, 올릴 거리가 생기면 노랗게 바뀌며 옆에 개수가 떠요(Windows는 숫자 대신 반짝이). **⌘⇧Space** 또는 **Ctrl+Shift+Space**로 작은 창을 열어요. 맨 위에는 **지금 나를 기다리는 것**이 있어요. 승인이 필요한 세션, 질문한 세션, 다른 일을 하는 사이 끝난 세션이에요. 오늘의 추천은 그 아래에 있어요.

</td>
</tr>
<tr>
<td><img src="readme/ko/compose.png" alt="코딩 세션으로 쓴 게시물 초안과 고를 수 있는 말투 세 가지"></td>
<td><img src="readme/ko/menubar.png" alt="macOS 메뉴 막대의 노란 Vibemon 슬라임과 1, 그 아래 오늘의 초안이 담긴 작은 창"></td>
</tr>
<tr>
<td width="50%" valign="top">

### 🃏 올리고 싶은 주간 카드
한 주를 숫자로 담은 카드를 올릴 수 있어요. 개수만 담고, 코드·프롬프트·파일 이름은 절대 담지 않아요.

</td>
<td width="50%" valign="top">

### 📋 프로젝트마다 어디까지 했는지
같은 세션으로 프로젝트마다 짧은 인수인계도 만들어요. **에이전트가 보고한 것**, **기록에서 본 것**(테스트 통과·커밋·푸시), 기록에 없는 것, 다음 할 일을 근거 세션과 함께 보여 줘요. 내일 다시 앉았을 때 쓸모 있어요.

</td>
</tr>
<tr>
<td><img src="readme/ko/card.png" alt="이번 주 프로젝트 수와 세션 수가 적힌 주간 카드"></td>
<td><img src="readme/ko/handoff.png" alt="Claude Code 세션으로 만든 프로젝트 하나의 인수인계"></td>
</tr>
</table>

**0.2에 함께 들어 있는 것:** 색 팔레트 9가지, 활동 수와 주간 요약, 알림, 로그인할 때 실행, 일시정지, 7·30·90일 보관, 내보내기와 지우기, 스스로 설치되는 업데이트.

## 개인정보 한눈에

| | |
| --- | --- |
| **읽는 것** | 고른 폴더의 Claude Code·Codex 세션 파일(읽기 전용)과, 그 도구들이 열린 세션에 대해 알려 주는 상태. 로그인 파일이나 토큰, 설정이나 훅은 건드리지 않아요. |
| **남기는 것** | 가린 요약만 이 컴퓨터의 암호화 보관함에. 소스 코드, diff, 도구 출력, 파일 내용, 대화 전문은 남기지 않아요. |
| **보내는 것** | 기본은 없어요. 새 버전이 있는지 업데이트 주소에 묻는 것만 해요. **X에서 열기**·**Threads에서 열기**는 초안 글을 브라우저에 넘겨요. 내 Claude Code·Codex로 초안 다시 쓰기, Vibemon 계정, 앱에서 바로 게시는 켰을 때만 보내요. |
| **지우는 것** | 프로젝트를 빼면 그 요약도 같이 지워져요. 버튼 하나로 전부 지울 수 있어요. 원래 세션 파일은 건드리지 않아요. |

자세한 내용은 [PRIVACY.md](../PRIVACY.md)에 있어요.

## 설치

| 운영체제 | 파일 | 참고 |
| --- | --- | --- |
| **macOS 13 이상** (Apple Silicon, Intel) | `.dmg` | Developer ID 서명 + Apple 공증 |
| **Windows 10, 11** (x64) | `-setup.exe` | 현재 사용자에게만 설치, 관리자 권한 불필요. 처음에 경고가 한 번 뜨면 **추가 정보 → 실행** |

첫 공개 빌드가 나오면 [**updates.vibemon.dev**](https://updates.vibemon.dev)에서 받을 수 있어요. 그 뒤로는 6시간쯤마다 서명된 업데이트를 확인하고, 뒤에서 받아 두었다가 다시 시작하거나 종료할 때 설치해요. 환경설정 → 업데이트에서 끌 수 있어요.

## 자주 묻는 질문

<details>
<summary><b>알아서 게시하나요?</b></summary>

아니요. 내가 누르지 않으면 아무것도 올라가지 않아요. **X에서 열기**·**Threads에서 열기**는 그 사이트의 글쓰기 창을 글이 채워진 채 브라우저에서 열어 주고, 게시는 거기서 직접 눌러요. 앱 안에서 바로 게시하고 예약하는 기능은 Vibemon 계정이 필요하고 아직 공개되지 않았어요.
</details>

<details>
<summary><b>무엇을 올릴 거리로 보나요?</b></summary>

세션에 보이는 배포, 스토어 빌드, push(`git push`, `vercel deploy`, `eas build`, `eas update`, `eas submit`, `supabase db push`, `supabase functions deploy`, `wrangler deploy`, `firebase deploy`, `fly deploy`), 또는 같은 세션에서 테스트를 돌린 뒤 6시간 안에 한 커밋이에요. 파일을 고치기만 한 건 올릴 거리가 아니에요. 새 작업이 있는 프로젝트는 그래도 초안을 받아요. 올릴 거리는 Vibemon이 언제 알릴지만 정해요.
</details>

<details>
<summary><b>커밋할 때마다 알림이 오나요?</b></summary>

아니요. 프로젝트마다 4시간에 한 번, 전체로는 1시간에 한 번까지만 알리고, 열지 않은 신호는 하루가 지나면 사라져요. 환경설정에서 알림을 끄고 노란 슬라임만 남기거나, 메뉴 막대에서 Vibemon을 잠시 멈출 수도 있어요.
</details>

<details>
<summary><b>내 코드나 고객 정보가 글에 들어갈 수 있나요?</b></summary>

초안은 가린 요약으로 써요. 소스 코드, diff, 파일 내용으로는 쓰지 않아요. 홈 폴더 경로, 이메일, 키처럼 생긴 문자열은 가리지만 모든 걸 잡아내는 필터는 없으니, 올리기 전에 꼭 읽어 보세요. 그래서 게시는 늘 내가 직접 해요.
</details>

<details>
<summary><b>그냥 Claude한테 글을 써 달라고 하면 되지 않나요?</b></summary>

그래도 돼요. Vibemon은 하던 일을 멈추고 뭘 했는지 다시 설명하는 수고를 덜어 주고, 올리기 좋은 때를 대신 알아채요. 원하면 그 초안을 내 Claude Code·Codex에 맡겨 다시 쓰게 할 수 있어요.
</details>

<details>
<summary><b>AI나 내 토큰을 쓰나요?</b></summary>

기본은 아니에요. 이 컴퓨터의 정해진 규칙으로 써요. 원하면 환경설정 → 글 쓰는 방식에서 이미 설치된 Claude Code나 Codex에 다시 쓰기를 맡길 수 있어요. 내 계정으로, 도구를 끈 채 빈 폴더에서 돌고, 가린 요약만 받아요.
</details>

<details>
<summary><b>Claude Code·Codex 설정을 바꾸나요?</b></summary>

아니요. 훅을 추가하지도, 설정을 바꾸지도, 대신 승인하지도 않아요. 그 도구들이 원래 남기는 것을 읽기만 해요.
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
<summary><b>소스는 왜 공개하지 않나요?</b></summary>

Vibemon은 소스를 공개하지 않는 제품이에요. macOS 앱은 서명하고 Apple 공증을 받고, 모든 업데이트는 설치 전에 Vibemon 서명 키로 확인해요. 무엇을 읽고 남기고 보내는지는 [PRIVACY.md](../PRIVACY.md)에 다 적혀 있고, 읽는 도구에는 아무것도 덧붙이지 않아요.
</details>

<details>
<summary><b>아직 안 된 건 뭔가요?</b></summary>

앱에서 바로 게시와 예약, 게시물 성과, 계정과 동기화, 팀 공간, MCP 서버는 앱에 "연결 전"으로 표시돼요. 준비될 때까지 아무 동작도 하지 않아요.
</details>

## 라이선스

모든 권리 보유. Vibemon은 오픈소스가 아니에요.

<div align="center">
<br>
<sub><a href="https://www.streamize.net">Streamize</a> · <a href="https://vibemon.dev">vibemon.dev</a></sub>
</div>
