import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/** Exposes the <canvas> element so a game engine can attach later. */
export const GameCanvas = forwardRef<HTMLCanvasElement | null>(function GameCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useImperativeHandle<HTMLCanvasElement | null, HTMLCanvasElement | null>(ref, () => canvasRef.current);

  // Placeholder drawing only — replace with engine render loop.
  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#1a1612";
    ctx.font = "bold 48px 'Special Elite', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GAME CANVAS READY", c.width / 2, c.height / 2);
  }, []);

  return (
    <div className="doc-frame relative mx-auto w-full">
      <span className="absolute -top-3 left-6 bg-paper px-2 font-mono text-[10px] tracking-[0.3em] text-ink-faded">
        EXHIBIT A — 열람 후 폐기
      </span>
      <canvas
        id="game-canvas"
        ref={canvasRef}
        width={1280}
        height={720}
        className="block aspect-video w-full bg-paper-dark/40"
      />
    </div>
  );
});
