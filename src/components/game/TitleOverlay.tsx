import { useEffect, useState } from "react";

const PROLOGUE = [
  "수신: 제1검열국 베테랑 검열관",
  "귀하의 은퇴를 앞두고 마지막 특급 금서 폐기 임무를 하달한다.",
  "대상 문서: [███████] — 열람 즉시 모든 페이지를 말소할 것.",
  "이 임무가 끝나면, 당신의 기록도 함께 종결된다.",
];
const TOTAL = PROLOGUE.reduce((n, l) => n + l.length, 0);

const CONTROLS: [string, string][] = [
  ["이동", "A / D"],
  ["점프", "Space"],
  ["대시", "Shift"],
  ["베기", "J / 좌클릭"],
  ["검열", "K / 우클릭"],
];

export function TitleOverlay({ onStart }: { onStart: () => void }) {
  const [typed, setTyped] = useState(0);
  const done = typed >= TOTAL;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(TOTAL);
      return;
    }
    const id = window.setInterval(() => {
      setTyped((t) => {
        if (t >= TOTAL) window.clearInterval(id);
        return Math.min(TOTAL, t + 1);
      });
    }, 45);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      onClick={() => !done && setTyped(TOTAL)}
      className="paper-grain fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-paper p-6">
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
        <div className="mx-auto mt-8 min-h-36 max-w-xl space-y-2 text-left font-mono text-sm sm:text-base">
          {PROLOGUE.map((line, i) => {
            const before = PROLOGUE.slice(0, i).reduce((n, l) => n + l.length, 0);
            const shown = line.slice(0, Math.max(0, typed - before));
            if (!shown && !done) return null;
            const typing = !done && typed - before < line.length;
            return (
              <p key={i}>
                &gt; {shown}
                {typing && <span className="type-caret">▌</span>}
              </p>
            );
          })}
        </div>
        {!done && (
          <p className="mt-6 font-mono text-[10px] tracking-[0.3em] text-ink-faded">화면을 클릭하면 건너뜁니다</p>
        )}
        <div className={done ? "reveal-up" : "hidden"}>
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
    </div>
  );
}
