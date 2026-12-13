const CONTROLS: [string, string][] = [
  ["이동", "A / D"],
  ["점프", "Space"],
  ["대시", "Shift"],
  ["베기", "J / 좌클릭"],
  ["검열", "K / 우클릭"],
];

export function TitleOverlay({ onStart }: { onStart: () => void }) {
  return (
    <div className="paper-grain fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-paper p-6">
      <div className="w-full max-w-2xl py-10 text-center text-ink">
        <p className="font-mono text-xs tracking-[0.3em] text-ink-faded">
          DOC. NO. 0000-LP · 기밀 등급: <span className="redact-bar">최고기밀</span>
        </p>
        <h1 className="mt-6 font-mono text-4xl font-bold leading-tight sm:text-6xl">
          REDACTOR:
          <br />
          <span className="text-stamp">LAST PAGE</span>
        </h1>
        <p className="mt-4 font-serif text-xl tracking-widest">— 최종 폐기 명령서 —</p>
        <div className="mx-auto mt-6 max-w-md space-y-1 font-serif text-sm text-ink-faded">
          <p>본 문서를 수령한 검열관은 <span className="redact-bar">██████</span>의 마지막 페이지를</p>
          <p>지체 없이 <span className="redact-bar">██████</span> 처리할 것.</p>
        </div>
        <button onClick={onStart} className="ink-button mt-10 px-10 py-4 text-lg">
          임무 시작
        </button>
        <div className="mx-auto mt-12 max-w-md border-2 border-ink bg-paper-dark/60 p-4 text-left">
          <p className="mb-3 border-b border-ink/40 pb-2 font-mono text-xs tracking-[0.25em]">
            ※ 조작 지침 / CONTROLS
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-sm">
            {CONTROLS.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-serif font-bold">{k}</dt>
                <dd><kbd className="border border-ink px-1.5 py-0.5">{v}</kbd></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
