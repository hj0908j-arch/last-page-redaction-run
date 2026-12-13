# REDACTOR: LAST PAGE — UI 껍데기

게임 로직(물리, 이동, 전투)은 만들지 않습니다. 화면 디자인과 화면 전환만 만듭니다.

## 비주얼 방향
- 누런 종이 배경과 미세한 그레인 노이즈(SVG 필터), 진한 검정 잉크, 도장처럼 강한 빨강
- 폰트: Special Elite 또는 IBM Plex Mono(타자기 느낌) + Noto Serif KR(명조)
- 검열용 검은 줄, 문서 번호, 기밀 표기 같은 장식 요소

## 화면 구성
1. 타이틀 오버레이: 제목, 부제 "최종 폐기 명령서", '임무 시작' 버튼, 조작법 안내 박스(A/D, Space, Shift, J/좌클릭, K/우클릭)
2. 플레이 화면
   - 상단 HUD: 왼쪽에 잉크 칸 5개 체력, 가운데에 PAGE 01 / 03, 오른쪽에 검정/빨강 REDACT 게이지
   - 가운데: 16:9 반응형 `<canvas id="game-canvas" width="1280" height="720">`, 낡은 문서 프레임 테두리, 가운데 "GAME CANVAS READY" 문구
3. 스테이지 클리어: 빨간 도장 `[폐기 완료 / REDACTED]`이 쾅 찍히는 애니메이션, '다음 페이지' / '다시 하기' 버튼
4. 게임 오버: `[임무 실패 / 기록 말소]` 연출, '재시도' 버튼
5. 오른쪽 아래 작은 테스트 버튼: 클리어 보기 / 게임오버 보기 / 체력 -1

## 기술 세부사항
- `src/game/useGameUI.ts`: 상태 `{ gameState: 'title'|'playing'|'clear'|'gameover', hp, maxHp: 5, redactionGauge: 0–100, page, totalPages: 3 }`와 액션 `startGame`, `damage`, `heal`, `setGauge`, `clearStage`, `gameOver`, `nextPage`, `restart`를 가진 리듀서 훅
- 체력이 0이 되면 자동으로 gameover로 전환되고, 다음 페이지로 가면 page가 올라갑니다(마지막 페이지에서는 버튼 문구가 바뀝니다)
- 컴포넌트: `src/components/game/` 아래 TitleOverlay, Hud, GameCanvas(나중에 엔진을 연결할 canvas ref를 노출), ClearOverlay, GameOverOverlay, DebugPanel
- `src/routes/index.tsx`에서 조립하고, head 메타데이터에 게임 제목을 넣습니다
- 색상과 폰트 토큰은 `src/styles.css`에 oklch로 정의(paper, ink, stamp-red), 도장과 그레인 키프레임 포함
- 리듀서 규칙(체력 0이면 게임오버, 게이지 0–100 제한, 페이지 진행)에 대한 작은 vitest 테스트
