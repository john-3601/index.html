import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  r: number;
  a: number;
}

export default function RippleCanvas({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<Ripple[]>([]);
  const timeRef = useRef(0);
  const rafRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawWave = (x: number, y: number, r: number, a: number) => {
      ctx!.beginPath();
      const s = 50;
      const circumference = 2 * Math.PI * r;
      const step = circumference / s;
      for (let i = 0; i <= s; i++) {
        const theta = i * step / r;
        const r2 = r + Math.sin(theta * 8 - timeRef.current) * 2;
        const u = x + r2 * Math.cos(theta);
        const v = y + r2 * Math.sin(theta);
        if (i === 0) ctx!.moveTo(u, v);
        else ctx!.lineTo(u, v);
      }
      ctx!.closePath();
      ctx!.fillStyle = `rgba(56, 189, 248, ${a})`;
      ctx!.fill();
    };

    const render = () => {
      if (!active) {
        rafRef.current = requestAnimationFrame(render);
        return;
      }

      const width = container.offsetWidth;
      const height = container.offsetHeight;

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);

      timeRef.current += 0.05;
      const history = historyRef.current;

      for (let i = history.length - 1; i >= 0; i--) {
        const h = history[i];
        h.r += 2;
        h.a -= 0.005;
        if (h.r > 150 || h.a <= 0) {
          history.splice(i, 1);
          continue;
        }
        if (Math.floor(timeRef.current) % 2 === 0) {
          drawWave(h.x, h.y, h.r, h.a);
        }
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    const push = (x: number, y: number) => {
      x = Math.floor(x);
      y = Math.floor(y);
      const history = historyRef.current;
      if (history.length === 0) {
        history.push({ x, y, r: 0, a: 1 });
        return;
      }
      const last = history[history.length - 1];
      const d = Math.sqrt(Math.pow(last.x - x, 2) + Math.pow(last.y - y, 2));
      if (d > 10) {
        history.push({ x, y, r: 0, a: 1 });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (e.buttons) {
        const rect = canvas.getBoundingClientRect();
        push(e.clientX - rect.left, e.clientY - rect.top);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const touch = e.changedTouches[0];
      push(touch.clientX - rect.left, touch.clientY - rect.top);
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("touchmove", onTouchMove);
    };
  }, [active]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <div className="spectrum" />
      <div className="spectrum" style={{ transform: "rotate(180deg)" }} />
      <canvas
        ref={canvasRef}
        className="ripple-canvas"
        style={{ touchAction: "none" }}
      />
    </div>
  );
}
