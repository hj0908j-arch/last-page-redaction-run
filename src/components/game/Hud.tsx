import type { GameUIState } from "@/game/gameState";

export function Hud({ state }: { state: GameUIState }) {
  const { hp, maxHp, page, totalPages, redactionGauge } = state;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <header className="grid grid-cols-3 items-center gap-3 font-mono text-ink">
      <div className="min-w-0">
        <p className="text-[10px] tracking-[0.25em] text-ink-faded">INK / 체력</p>
        <div className="mt-1 flex gap-1.5" aria-label={`체력 ${hp} / ${maxHp}`}>
          {Array.from({ length: maxHp }, (_, i) => (
            <span key={i} className={`ink-cell ${i < hp ? "ink-cell-full" : ""}`} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <p className="text-[10px] tracking-[0.25em] text-ink-faded">CURRENT</p>
        <p className="text-lg font-bold tracking-widest sm:text-2xl">
          PAGE {pad(page)} <span className="text-stamp">/</span> {pad(totalPages)}
        </p>
      </div>
      <div className="min-w-0 text-right">
        <p className="text-[10px] tracking-[0.25em] text-ink-faded">
          REDACT <span className="text-stamp">{Math.round(redactionGauge)}%</span>
        </p>
        <div className="ml-auto mt-1 h-4 w-full max-w-56 border-2 border-ink bg-paper">
          <div
            className={`h-full transition-[width] duration-300 ${redactionGauge >= 100 ? "bg-stamp" : "bg-ink"}`}
            style={{ width: `${redactionGauge}%` }}
          />
        </div>
      </div>
    </header>
  );
}
