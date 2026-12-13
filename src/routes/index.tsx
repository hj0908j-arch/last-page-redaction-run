import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { useGameUI } from "@/game/useGameUI";
import { TitleOverlay } from "@/components/game/TitleOverlay";
import { Hud } from "@/components/game/Hud";
import { GameCanvas } from "@/components/game/GameCanvas";
import { ClearOverlay } from "@/components/game/ClearOverlay";
import { GameOverOverlay } from "@/components/game/GameOverOverlay";
import { DebugPanel } from "@/components/game/DebugPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REDACTOR: LAST PAGE — 최종 폐기 명령서" },
      { name: "description", content: "문서 검열관의 마지막 임무를 다룬 2D 횡스크롤 액션 게임." },
      { property: "og:title", content: "REDACTOR: LAST PAGE" },
      { property: "og:description", content: "문서 검열관의 마지막 임무를 다룬 2D 횡스크롤 액션 게임." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { state, actions } = useGameUI();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  return (
    <main className="paper-grain relative min-h-screen bg-paper text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-8">
        <Hud state={state} />
        <GameCanvas ref={canvasRef} />
        <p className="text-center font-mono text-[10px] tracking-[0.3em] text-ink-faded">
          — 본 문서는 열람 즉시 폐기됨 · DEPT. OF REDACTION —
        </p>
      </div>

      {state.gameState === "title" && <TitleOverlay onStart={actions.startGame} />}
      {state.gameState === "clear" && (
        <ClearOverlay isLastPage={state.page >= state.totalPages} onNext={actions.nextPage} onRetry={actions.restart} />
      )}
      {state.gameState === "gameover" && <GameOverOverlay onRetry={actions.restart} />}
      {state.gameState !== "title" && <DebugPanel actions={actions} gauge={state.redactionGauge} />}
    </main>
  );
}
