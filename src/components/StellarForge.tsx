"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { STELLAR_OBJECTS, FUSION_STEPS } from "./content";

/**
 * StellarForge — a live stellar-fusion engine. A pulsing radial core in the
 * active object's accent color, protons spiraling inward, periodic fusion-flash
 * bursts emitting photon sparks. The core's mood reshapes per STELLAR_OBJECT:
 * black hole = dark core + accretion ring + inward streaks, supernova = periodic
 * mega-flash, neutron star = tight fast-spinning beacon, etc.
 */

// hex "#rrggbb" -> "r,g,b" for rgba() interpolation
function rgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

type Mode = "star" | "giant" | "supernova" | "neutron" | "hole" | "quasar";
const MODES: Mode[] = ["star", "giant", "supernova", "neutron", "hole", "quasar"];

export default function StellarForge() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;

  const obj = STELLAR_OBJECTS[active];

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = 1, cx = 0, cy = 0;

    type Proton = { ang: number; rad: number; spin: number; r: number; tw: number };
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number };
    let protons: Proton[] = [];
    let sparks: Spark[] = [];
    let bg: { x: number; y: number; r: number; ph: number }[] = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2; cy = h / 2;

      // cap particle count by area for performance
      const n = Math.min(120, Math.floor((w * h) / 5200));
      const maxR = Math.min(w, h) * 0.46;
      protons = Array.from({ length: n }, () => ({
        ang: Math.random() * Math.PI * 2,
        rad: Math.min(w, h) * 0.12 + Math.random() * maxR,
        spin: 0.004 + Math.random() * 0.012,
        r: 0.7 + Math.random() * 1.7,
        tw: Math.random() * Math.PI * 2,
      }));

      const bn = Math.min(110, Math.floor((w * h) / 9000));
      bg = Array.from({ length: bn }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.1 + 0.2, ph: Math.random() * Math.PI * 2,
      }));
    }

    let t = 0;
    let lastFlash = 0;

    function frame() {
      t += 0.016;
      const mode = MODES[activeRef.current];
      const c = rgb(STELLAR_OBJECTS[activeRef.current].accent);
      const baseR = Math.min(w, h) * 0.16;

      ctx.clearRect(0, 0, w, h);

      // background starfield
      for (const s of bg) {
        const a = 0.16 + 0.26 * (0.5 + 0.5 * Math.sin(t * 1.2 + s.ph));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,236,227,${a})`;
        ctx.fill();
      }

      // ---- supernova periodic mega-flash envelope ----
      let flash = 0;
      if (mode === "supernova") {
        const cyc = (t % 4.2) / 4.2;          // burst every ~4.2s
        flash = cyc < 0.18 ? Math.sin((cyc / 0.18) * Math.PI) : 0;
      }
      // neutron pulses very fast & tight; star/giant breathe slowly
      const breathe =
        mode === "neutron" ? 0.5 + 0.5 * Math.sin(t * 6) :
        mode === "quasar" ? 0.55 + 0.45 * Math.sin(t * 2.4) :
        0.6 + 0.4 * Math.sin(t * 1.5);

      const coreR =
        mode === "giant" ? baseR * (1.5 + 0.18 * breathe) :
        mode === "neutron" ? baseR * 0.42 :
        mode === "hole" ? baseR * 0.7 :
        baseR * (1 + 0.16 * breathe) * (1 + flash * 1.4);

      ctx.globalCompositeOperation = "lighter";

      // ---- black hole: accretion glow ring + dark core ----
      if (mode === "hole") {
        // accretion disk glow ring
        for (let k = 0; k < 3; k++) {
          const rr = coreR * (1.35 + k * 0.28);
          ctx.beginPath();
          ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.lineWidth = 6 - k * 1.6;
          ctx.strokeStyle = `rgba(${c},${(0.32 - k * 0.08) * breathe})`;
          ctx.stroke();
        }
        const ring = ctx.createRadialGradient(cx, cy, coreR * 0.9, cx, cy, coreR * 2.6);
        ring.addColorStop(0, `rgba(${c},0)`);
        ring.addColorStop(0.4, `rgba(${c},${0.34 * breathe})`);
        ring.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = ring;
        ctx.fillRect(cx - coreR * 2.6, cy - coreR * 2.6, coreR * 5.2, coreR * 5.2);
        // dark event horizon
        ctx.globalCompositeOperation = "source-over";
        ctx.beginPath();
        ctx.arc(cx, cy, coreR * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = "#04050a";
        ctx.fill();
        ctx.globalCompositeOperation = "lighter";
      } else {
        // ---- glowing radial core (everything else) ----
        const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.4);
        const peak = mode === "neutron" ? 0.95 : 0.7 + flash * 0.3;
        halo.addColorStop(0, `rgba(${c},${peak})`);
        halo.addColorStop(0.18, `rgba(${c},${0.55 * (mode === "neutron" ? 1.2 : 1)})`);
        halo.addColorStop(0.5, `rgba(${c},${0.18 + flash * 0.4})`);
        halo.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = halo;
        ctx.fillRect(cx - coreR * 3.4, cy - coreR * 3.4, coreR * 6.8, coreR * 6.8);

        // hot white center
        const center = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 0.7);
        center.addColorStop(0, `rgba(255,250,240,${0.85 + flash * 0.15})`);
        center.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = center;
        ctx.fillRect(cx - coreR, cy - coreR, coreR * 2, coreR * 2);

        // red-giant outer cooler shell
        if (mode === "giant") {
          ctx.beginPath();
          ctx.arc(cx, cy, coreR * 1.18, 0, Math.PI * 2);
          ctx.lineWidth = 10;
          ctx.strokeStyle = `rgba(${rgb("#ff6a2c")},${0.12 * breathe})`;
          ctx.stroke();
        }
      }

      // ---- neutron star: rotating beacon sweep ----
      if (mode === "neutron") {
        const beam = t * 5;
        for (const dir of [0, Math.PI]) {
          const a = beam + dir;
          const len = Math.min(w, h) * 0.55;
          const grad = ctx.createLinearGradient(cx, cy, cx + Math.cos(a) * len, cy + Math.sin(a) * len);
          grad.addColorStop(0, `rgba(${c},0.5)`);
          grad.addColorStop(1, `rgba(${c},0)`);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a + 0.06) * coreR, cy + Math.sin(a + 0.06) * coreR);
          ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
          ctx.lineTo(cx + Math.cos(a - 0.06) * coreR, cy + Math.sin(a - 0.06) * coreR);
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      // ---- quasar: bipolar relativistic jets ----
      if (mode === "quasar") {
        for (const dir of [-1, 1]) {
          const len = Math.min(w, h) * 0.5 * (0.9 + 0.1 * breathe);
          const grad = ctx.createLinearGradient(cx, cy, cx, cy + dir * len);
          grad.addColorStop(0, `rgba(255,250,240,0.55)`);
          grad.addColorStop(1, `rgba(${c},0)`);
          ctx.beginPath();
          ctx.moveTo(cx - coreR * 0.4, cy);
          ctx.lineTo(cx, cy + dir * len);
          ctx.lineTo(cx + coreR * 0.4, cy);
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      // ---- protons spiraling inward ----
      const dir = mode === "neutron" ? 2.4 : mode === "hole" ? 1.7 : 1;
      for (const p of protons) {
        p.ang += p.spin * dir;
        p.rad -= 0.18 * dir + (mode === "hole" ? 0.5 : 0);
        if (p.rad < coreR * 0.9) {
          // recycle to outer edge
          p.rad = Math.min(w, h) * (0.32 + Math.random() * 0.16);
          p.ang = Math.random() * Math.PI * 2;
        }
        const x = cx + Math.cos(p.ang) * p.rad;
        const y = cy + Math.sin(p.ang) * p.rad;
        p.tw += 0.06;
        const tw = 0.45 + 0.55 * Math.sin(p.tw);

        // black hole draws inward streaks rather than dots
        if (mode === "hole") {
          const x2 = cx + Math.cos(p.ang - 0.18) * (p.rad + 14);
          const y2 = cy + Math.sin(p.ang - 0.18) * (p.rad + 14);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = `rgba(${c},${0.4 * tw})`;
          ctx.lineWidth = p.r * 0.8;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c},${0.4 + 0.5 * tw})`;
          ctx.fill();
        }
      }

      // ---- fusion flashes: spawn outward photon sparks ----
      const interval = mode === "neutron" ? 0.22 : mode === "hole" ? 0.5 : 0.4;
      if (t - lastFlash > interval && sparks.length < 80) {
        lastFlash = t;
        const burst = mode === "supernova" && flash > 0.3 ? 14 : 3;
        for (let i = 0; i < burst; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 1.4 + Math.random() * 2.4 + flash * 3;
          sparks.push({
            x: cx + Math.cos(a) * coreR * 0.6,
            y: cy + Math.sin(a) * coreR * 0.6,
            vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            life: 0, max: 28 + Math.random() * 26,
          });
        }
      }
      sparks = sparks.filter((s) => s.life < s.max);
      for (const s of sparks) {
        s.life++;
        s.x += s.vx; s.y += s.vy;
        s.vx *= 0.97; s.vy *= 0.97;
        const a = 1 - s.life / s.max;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.6 * a + 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${0.7 * a})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* canvas furnace */}
      <div
        className="relative overflow-hidden rounded-xl border border-ember-500/15 bg-void-950"
        style={{ height: "clamp(320px, 46vw, 420px)" }}
      >
        <canvas ref={ref} className="h-full w-full" />
        <div className="pointer-events-none absolute left-4 top-3 label-mono text-ghost-300/70">
          {lang === "zh" ? "聚变核心" : "Fusion Core"}
        </div>
      </div>

      {/* chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {STELLAR_OBJECTS.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.name.en}
              onClick={() => setActive(i)}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                lang === "zh" ? "zh" : "display"
              }`}
              style={{
                borderColor: on ? s.accent : "rgba(255,206,130,0.16)",
                background: on ? `${s.accent}22` : "rgba(12,14,22,0.6)",
                color: on ? s.accent : "#a39c8d",
                boxShadow: on ? `0 0 18px -6px ${s.accent}` : "none",
              }}
              aria-pressed={on}
            >
              <span
                className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
                style={{ background: s.accent, boxShadow: on ? `0 0 8px ${s.accent}` : "none" }}
              />
              {s.name[lang]}
            </button>
          );
        })}
      </div>

      {/* detail panel */}
      <div
        key={active}
        className="lang-fade mt-4 rounded-xl border bg-void-900/60 p-4 md:p-5"
        style={{ borderColor: `${obj.accent}33` }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
            <T v={obj.name} />
          </div>
          <div className="label-mono" style={{ color: obj.accent }}>
            {lang === "zh" ? "能量输出" : "Energy Output"}
          </div>
        </div>
        <div
          className="mono mt-1 text-2xl md:text-3xl"
          style={{ color: obj.accent, textShadow: `0 0 22px ${obj.accent}66` }}
        >
          {obj.output[lang]}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ghost-300">
          <T v={obj.gloss} />
        </p>
      </div>

      {/* proton–proton chain */}
      <div className="mt-6">
        <div className="rule-energy mb-4 h-px w-full" />
        <div className="label-mono mb-3 text-ghost-300/70">
          {lang === "zh" ? "质子-质子链 · 太阳的反应" : "Proton–Proton Chain · The Sun's Reaction"}
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {FUSION_STEPS.map((f, i) => (
            <div key={f.step.en} className="relative">
              <div className="h-full rounded-xl border border-ember-500/20 bg-void-800/70 p-4">
                <div className="flex items-center gap-2">
                  <span className="label-mono text-ember-400">0{i + 1}</span>
                  <span className="h-px flex-1 bg-ember-500/20" />
                </div>
                <div className="mono mt-2 text-base text-ember-300 md:text-lg">{f.step[lang]}</div>
                <p className="mt-2 text-xs leading-relaxed text-ghost-300">
                  <T v={f.detail} />
                </p>
              </div>
              {/* flowing arrow between steps */}
              {i < FUSION_STEPS.length - 1 && (
                <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 md:block">
                  <span className="pulse text-lg text-plasma-400" style={{ color: "#5cf0e6" }}>
                    →
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-flux-500/25 bg-void-900/60 p-3">
          <span className="pulse h-2.5 w-2.5 shrink-0 rounded-full bg-flux-400" style={{ boxShadow: "0 0 12px #d98cff" }} />
          <p className="text-sm text-ghost-200">
            <T
              v={{
                en: "Only ~0.7% of the fusing mass becomes light — yet that fraction has powered the Sun for 4.6 billion years.",
                zh: "聚变质量中仅约 0.7% 化为光——但正是这一小部分，已为太阳供能 46 亿年。",
              }}
            />
          </p>
        </div>
      </div>
    </div>
  );
}
