"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { QUANTUM_CONCEPTS } from "./content";

/**
 * Section 8 — "Empty space is not empty."
 * A live canvas simulation of the seething quantum vacuum: virtual
 * particle–antiparticle pairs continuously pop into existence, drift apart,
 * then annihilate within a short lifetime — a faintly boiling ground floor of
 * fields. Mirrors MissionField.tsx (raf + dpr + resize + cleanup).
 */
export default function QuantumVacuum() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = 1;

    // a pooled virtual pair: born at (x,y), the two members drift apart along
    // the unit vector (dx,dy), live for `life` seconds, then annihilate.
    type Pair = { x: number; y: number; dx: number; dy: number; life: number; age: number; sep: number; hue: number; alive: boolean };
    let pool: Pair[] = [];
    let cap = 0;

    // flux / plasma palette, sampled per pair
    const PALETTE: [string, string][] = [
      ["200,97,255", "45,226,214"],   // flux + / plasma −
      ["217,140,255", "92,240,230"],
      ["232,188,255", "155,247,240"],
    ];

    function spawn(p: Pair) {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      const ang = Math.random() * Math.PI * 2;
      p.dx = Math.cos(ang);
      p.dy = Math.sin(ang);
      p.life = 0.7 + Math.random() * 1.6;
      p.age = 0;
      p.sep = 9 + Math.random() * 22;
      p.hue = Math.floor(Math.random() * 3);
      p.alive = true;
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // cap pairs by area for performance
      cap = Math.min(70, Math.max(22, Math.floor((w * h) / 7200)));
      pool = Array.from({ length: cap }, () => {
        const p: Pair = { x: 0, y: 0, dx: 1, dy: 0, life: 1, age: 0, sep: 12, hue: 0, alive: false };
        spawn(p);
        p.age = Math.random() * p.life; // de-sync births
        return p;
      });
    }

    let last = performance.now();
    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // fade the field rather than hard-clear — leaves faint boiling residue
      ctx.fillStyle = "rgba(5,6,11,0.34)";
      ctx.fillRect(0, 0, w, h);

      for (const p of pool) {
        if (!p.alive) { spawn(p); continue; }
        p.age += dt;
        const f = p.age / p.life;            // 0..1 lifecycle
        if (f >= 1) { spawn(p); continue; }

        // envelope: glow on appearance and on annihilation, faint between
        const appear = Math.min(1, f / 0.18);
        const vanish = Math.min(1, (1 - f) / 0.18);
        const env = Math.min(appear, vanish);

        // members drift apart, peaking near mid-life, then back together
        const sep = p.sep * Math.sin(f * Math.PI);
        const ex = p.dx * sep, ey = p.dy * sep;
        const [posC, negC] = PALETTE[p.hue % PALETTE.length];

        // connecting filament between the pair (the fluctuation)
        ctx.strokeStyle = `rgba(217,140,255,${0.08 * env})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(p.x - ex, p.y - ey);
        ctx.lineTo(p.x + ex, p.y + ey);
        ctx.stroke();

        // the + and − members, each with a soft radial glow
        drawMember(p.x + ex, p.y + ey, posC, env, "+");
        drawMember(p.x - ex, p.y - ey, negC, env, "−");
      }

      raf = requestAnimationFrame(frame);
    }

    function drawMember(x: number, y: number, col: string, env: number, sign: string) {
      const r = 1.6 + 1.8 * env;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 11 * (0.5 + env));
      g.addColorStop(0, `rgba(${col},${0.5 * env})`);
      g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 11 * (0.5 + env), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${col},${0.55 + 0.4 * env})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      // faint charge sign
      ctx.fillStyle = `rgba(251,247,241,${0.4 * env})`;
      ctx.font = "6px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(sign, x, y - 5.5);
    }

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  const sel = QUANTUM_CONCEPTS[active];

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* live vacuum canvas */}
      <div className="relative h-[300px] overflow-hidden rounded-xl border border-flux-500/20 bg-void-950 md:h-[360px]">
        <canvas ref={ref} className="h-full w-full" />
        <div className="pointer-events-none absolute left-4 top-3">
          <div className="label-mono text-flux-300/80">Quantum vacuum</div>
        </div>
        <div className="pointer-events-none absolute bottom-3 right-4 text-right">
          <div className="mono text-[0.62rem] text-ghost-500">
            {QUANTUM_CONCEPTS.length} concepts · live fluctuations
          </div>
        </div>
      </div>

      {/* concept grid — click to focus */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-5">
        {QUANTUM_CONCEPTS.map((c, i) => {
          const on = i === active;
          return (
            <button
              key={c.name.en}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group rounded-xl border bg-void-800/60 p-3 text-left transition"
              style={{
                borderColor: on ? `${c.accent}88` : "rgba(200,97,255,0.14)",
                boxShadow: on ? `0 0 26px -8px ${c.accent}, inset 0 0 0 1px ${c.accent}22` : "none",
              }}
              aria-pressed={on}
            >
              <span
                className="block h-1.5 w-1.5 rounded-full transition-all"
                style={{ background: c.accent, boxShadow: `0 0 8px ${c.accent}`, opacity: on ? 1 : 0.5 }}
              />
              <span
                className={`mt-2 block text-[0.82rem] leading-tight ${lang === "zh" ? "zh" : "display"}`}
                style={{ color: on ? c.accent : "#cfc9bd" }}
              >
                {c.name[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* focused gloss panel */}
      <div
        key={active}
        className="lang-fade mt-3 flex items-start gap-3 rounded-xl border bg-void-900/70 p-4"
        style={{ borderColor: `${sel.accent}33` }}
      >
        <span
          className="mt-1 h-3 w-3 shrink-0 rounded-full"
          style={{ background: sel.accent, boxShadow: `0 0 12px ${sel.accent}` }}
        />
        <div>
          <div className={`display text-base text-ghost-50 ${lang === "zh" ? "zh" : ""}`} style={{ color: sel.accent }}>
            <T v={sel.name} />
          </div>
          <p className="mt-1 text-sm leading-relaxed text-ghost-300">
            <T v={sel.gloss} />
          </p>
        </div>
      </div>

      {/* bilingual caption */}
      <p className={`mt-4 text-center text-xs text-ghost-500 ${lang === "zh" ? "zh" : "mono"}`}>
        <T
          v={{
            en: "The lowest-energy state of the universe is not nothing.",
            zh: "宇宙的最低能量态，并不是「无」。",
          }}
        />
      </p>
    </div>
  );
}
