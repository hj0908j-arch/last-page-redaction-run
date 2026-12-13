import type { GameUIActions } from "@/game/useGameUI";

export function DebugPanel({ actions, gauge }: { actions: GameUIActions; gauge: number }) {
  const btn = "border border-ink bg-paper px-2 py-1 font-mono text-[11px] hover:bg-ink hover:text-paper";
  return (
    <div className="fixed bottom-3 right-3 z-50 flex flex-col gap-1 border border-dashed border-ink/60 bg-paper/90 p-2">
      <p className="font-mono text-[9px] tracking-widest text-ink-faded">UI TEST</p>
      <button className={btn} onClick={actions.clearStage}>클리어 보기</button>
      <button className={btn} onClick={actions.gameOver}>게임오버 보기</button>
      <button className={btn} onClick={() => actions.damage(1)}>체력 -1</button>
      <button className={btn} onClick={() => actions.setGauge(gauge >= 100 ? 0 : gauge + 25)}>게이지 +25</button>
    </div>
  );
}
