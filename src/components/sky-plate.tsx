import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number };

function field(n: number): Star[] {
  const out: Star[] = [];
  let s = 42;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < n; i++) {
    out.push({
      x: rnd(),
      y: rnd(),
      r: rnd() * 1.4 + 0.3,
      a: 0.25 + rnd() * 0.7,
    });
  }
  return out;
}

const STARS = field(140);

export function SkyPlate() {
  const ref = useRef<HTMLCanvasElement>(null);
  const magRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const draw = (t: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createRadialGradient(w * 0.7, h * 0.2, 20, w * 0.5, h * 0.6, w * 0.7);
      g.addColorStop(0, "#16324a");
      g.addColorStop(1, "#071018");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (const star of STARS) {
        const tw = reduce ? star.a : star.a * (0.75 + 0.25 * Math.sin(t * 0.0015 + star.x * 20));
        ctx.fillStyle = `rgba(243,247,251,${tw})`;
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const phase = reduce ? 0.15 : (Math.sin(t * 0.0007) + 1) / 2;
      const flux = 0.35 + 0.65 * (1 - phase);
      const targets = [
        { x: 0.28, y: 0.42, color: "#3ad7f5", label: "C1", r: 7 },
        { x: 0.62, y: 0.3, color: "#3ad7f5", label: "C2", r: 5.5 },
        { x: 0.48, y: 0.68, color: "#3ad7f5", label: "C3", r: 6 },
        { x: 0.74, y: 0.58, color: "#f3f7fb", label: "K", r: 6.5 },
      ];
      const variable = { x: 0.4, y: 0.48, r: 5 + flux * 6 };

      const ring = (x: number, y: number, color: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x * w, y * h, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(x * w, y * h, 30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      };

      ring(variable.x, variable.y, "#e6c27a");
      ctx.fillStyle = `rgba(230,194,122,${0.55 + flux * 0.45})`;
      ctx.beginPath();
      ctx.arc(variable.x * w, variable.y * h, variable.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "600 12px Manrope, sans-serif";
      ctx.fillStyle = "#e6c27a";
      ctx.fillText("V", variable.x * w + 26, variable.y * h - 18);

      for (const item of targets) {
        ring(item.x, item.y, item.color);
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(item.x * w, item.y * h, item.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(item.label, item.x * w + 26, item.y * h - 14);
      }

      const mag = (2.12 + phase * 1.15).toFixed(2);
      if (magRef.current) magRef.current.textContent = mag;
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="overflow-hidden rounded-card panel">
          <canvas ref={ref} className="h-80 w-full sm:h-96" aria-label="Живое поле: переменная и звёзды сравнения" />
        </div>
        <div>
          <p className="kicker text-gold">Поле кадра</p>
          <h2 className="mt-2 text-3xl font-semibold">Одна экспозиция, пять апертур</h2>
          <p className="mt-4 text-muted">
            Переменная V тускнеет на глазах. Сравнения C держат шкалу, контрольная K показывает шум измерения.
          </p>
          <p className="mt-6 text-sm text-muted">Блеск V, зв. вел.</p>
          <p className="grad-num font-display text-5xl font-semibold">
            <span ref={magRef}>2.12</span>
          </p>
        </div>
      </div>
    </section>
  );
}
