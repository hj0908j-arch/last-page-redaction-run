export function GameOverOverlay({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-ink/85 p-6">
      <div className="text-center text-paper">
        <p className="font-mono text-xs tracking-[0.4em] text-stamp">FILE STATUS: TERMINATED</p>
        <p className="mt-4 font-serif text-4xl font-black sm:text-6xl">
          <span className="strike-red">임무 실패</span>
        </p>
        <p className="mt-3 font-mono text-lg tracking-[0.3em] sm:text-2xl">
          기록 말소 <span className="bg-paper px-16 align-middle" />
        </p>
      </div>
      <button onClick={onRetry} className="stamp-button px-10 py-3">재시도</button>
    </div>
  );
}
