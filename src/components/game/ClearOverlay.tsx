export function ClearOverlay({ isLastPage, onNext, onRetry }: { isLastPage: boolean; onNext: () => void; onRetry: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-ink/40 p-6 backdrop-blur-[1px]">
      <div className="stamp stamp-slam">
        <p className="font-serif text-4xl font-black sm:text-6xl">폐기 완료</p>
        <p className="mt-1 font-mono text-xl tracking-[0.4em] sm:text-3xl">REDACTED</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <button onClick={onNext} className="ink-button px-8 py-3">{isLastPage ? "임무 종료" : "다음 페이지"}</button>
        <button onClick={onRetry} className="paper-button px-8 py-3">다시 하기</button>
      </div>
    </div>
  );
}
