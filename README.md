# Last Page Redaction Run

2D 횡스크롤 액션 웹 게임 'REDACTOR: LAST PAGE'의 UI 껍데기(레이아웃 및 화면 구성)만 만들어줘.

실제 게임 물리 엔진, 캐릭터 이동, 전투 로직은 나중에 다른 곳에서 채워 넣을 거니까 절대 구현하지 말고, 디자인과 상태 전환(UI) 완성도에만 집중해줘.



[비주얼 테마]

- 콘셉트: 평생 금서를 지워온 베테랑 '문서 검열관'의 마지막 임무.

- 스타일: 오래된 누런 종이 질감(미세한 노이즈/그레인), 진한 검은색 잉크, 강렬한 빨간색(도장/수정펜 포인트).

- 폰트: 타자기 느낌의 모노스페이스 또는 클래식한 명조/세리프 계열 조합.



[필수 화면 구성 (React 상태로 전환 가능하게)]

1. 타이틀 오버레이 (게임 시작 전):

   - 게임 제목: REDACTOR: LAST PAGE

   - 부제: 최종 폐기 명령서

   - '임무 시작' 버튼 (클릭 시 플레이 화면으로 전환)

   - 하단에 깔끔한 조작법 안내 박스 (이동: A/D, 점프: Space, 대시: Shift, 베기: J/좌클릭, 검열: K/우클릭)



2. 플레이 화면 (메인):

   - 상단 HUD:

     - 왼쪽: 주인공 체력 (잉크 병 또는 잉크 칸 5개 디자인)

     - 중앙: 현재 스테이지 표시 (예: PAGE 01 / 03)

     - 오른쪽: '검열(REDACT)' 게이지 바 (검은색/빨간색 스타일)

   - 중앙 게임 영역:

     - 16:9 비율의 반응형 <canvas id="game-canvas" width="1280" height="720"> 배치.

     - 캔버스 테두리는 낡은 문서 프레임처럼 꾸며주고, 내부에는 임시로 "GAME CANVAS READY" 텍스트만 중앙에 띄워둬.



3. 스테이지 클리어 오버레이:

   - 화면 중앙에 붉은색 잉크로 쾅 찍힌 느낌의 거대한 `[폐기 완료 / REDACTED]` 도장 연출.

   - '다음 페이지' / '다시 하기' 버튼.



4. 게임 오버 오버레이:

   - `[임무 실패 / 기록 말소]` 연출 및 '재시도' 버튼.



[개발자 친화적 구조]

- 나중에 <canvas> 안에 게임 로직을 바로 연결할 수 있도록, HUD의 체력(hp), 검열 게이지(redactionGauge), 화면 상태(gameState: 'title' | 'playing' | 'clear' | 'gameover')를 쉽게 제어할 수 있게 깔끔한 상태 구조로 분리해줘.

- 우측 하단에 UI 테스트용 임시 버튼(클리어 보기 / 게임오버 보기 / 체력 -1)을 작게 넣어줘서 디자인을 바로 확인할 수 있게 해줘.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/de3ace0a-af48-4ee7-8e7e-b031c018fa40).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
