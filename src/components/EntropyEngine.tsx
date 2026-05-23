"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { THERMO_LAWS, ENTROPY_DOMAINS } from "./content";

/**
 * A real diffusion simulation. ~150 particles start crammed in one corner — a
 * low-entropy, ordered state. Released, they spread to fill the box, and a live
 * Shannon-entropy meter (computed over a grid of cells) climbs toward its
 * maximum and stays there. You can compress them again — but only by spending an
 * intervention. The arrow of time, on screen.
 */
export default function EntropyEngine() {
  const { lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [entropy, setEntropy] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [peak, setPeak] = useState(0);

  // mutable sim state lives in refs so the rAF loop sees fresh values
  const playRef = useRef(true);
  const compressRef = useRef(false);
  useEffect(() => { playRef.current = playing; }, [playing]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0, w = 0, h = 0, dpr = 1;

    const N = 150;
    const COLS = 12, ROWS = 6;
    type P = { x: number; y: number; vx: number; vy: number };
    let parts: P[] = [];

    function spawn(corner: boolean) {
      parts = Array.from({ length: N }, () => {
        const ang = Math.random() * Math.PI * 2;
        const sp = 0.7 + Math.random() * 1.0;
        return {
          x: corner ? Math.random() * w * 0.22 + w * 0.02 : Math.random() * w,
          y: corner ? Math.random() * h * 0.9 + h * 0.05 : Math.random() * h,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
        };
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (parts.length === 0) spawn(true);
    }

    function computeEntropy() {
      const cells = new Array(COLS * ROWS).fill(0);
      for (const p of parts) {
        const cx = Math.min(COLS - 1, Math.max(0, Math.floor((p.x / w) * COLS)));
        const cy = Math.min(ROWS - 1, Math.max(0, Math.floor((p.y / h) * ROWS)));
        cells[cy * COLS + cx]++;
      }
      let H = 0;
      for (const c of cells) {
        if (c > 0) { const pr = c / N; H -= pr * Math.log(pr); }
      }
      return H / Math.log(COLS * ROWS); // normalize to [0,1]
    }

    let frameCount = 0;
    function frame() {
      frameCount++;
      if (playRef.current) {
        const compressing = compressRef.current;
        for (const p of parts) {
          if (compressing) {
            // an intervention: herd everyone back to the left — costs work
            p.vx += (w * 0.12 - p.x) * 0.0008;
            p.vy += (h * 0.5 - p.y) * 0.0002;
          }
          p.x += p.vx; p.y += p.vy;
          if (p.x < 2) { p.x = 2; p.vx = Math.abs(p.vx); }
          if (p.x > w - 2) { p.x = w - 2; p.vx = -Math.abs(p.vx); }
          if (p.y < 2) { p.y = 2; p.vy = Math.abs(p.vy); }
          if (p.y > h - 2) { p.y = h - 2; p.vy = -Math.abs(p.vy); }
        }
      }

      // draw
      ctx.clearRect(0, 0, w, h);
      // grid backdrop
      ctx.strokeStyle = "rgba(255,206,130,0.05)";
      ctx.lineWidth = 1;
      for (let i = 1; i < COLS; i++) { ctx.beginPath(); ctx.moveTo((w * i) / COLS, 0); ctx.lineTo((w * i) / COLS, h); ctx.stroke(); }
      for (let j = 1; j < ROWS; j++) { ctx.beginPath(); ctx.moveTo(0, (h * j) / ROWS); ctx.lineTo(w, (h * j) / ROWS); ctx.stroke(); }

      for (const p of parts) {
        // color by horizontal position: ember (left/hot) → plasma (right)
        const f = p.x / w;
        const r = Math.round(255 - f * 210);
        const g = Math.round(158 + f * 68);
        const b = Math.round(44 + f * 170);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},0.9)`;
        ctx.fill();
      }

      if (frameCount % 6 === 0) {
        const e = computeEntropy();
        setEntropy(e);
        setPeak((pk) => (e > pk ? e : pk));
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);

    // expose controls via closure on the canvas element
    (canvas as any)._reset = () => { compressRef.current = false; spawn(true); setPeak(0); };
    (canvas as any)._compress = (on: boolean) => { compressRef.current = on; };

    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  const pct = Math.round(entropy * 100);
  const peakPct = Math.round(peak * 100);

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="label-mono">{lang === "zh" ? "扩散模拟 · 第二定律" : "diffusion sim · the second law"}</div>
          <h3 className={`mt-1 display text-2xl text-ember-300 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "Order spends itself", zh: "秩序，自我耗散" }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="rounded-full border border-ember-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-ember-300 transition hover:border-ember-400"
          >
            {playing ? (lang === "zh" ? "暂停" : "pause") : (lang === "zh" ? "运行" : "play")}
          </button>
          <button
            onMouseDown={() => (ref.current as any)?._compress(true)}
            onMouseUp={() => (ref.current as any)?._compress(false)}
            onMouseLeave={() => (ref.current as any)?._compress(false)}
            className="rounded-full border border-plasma-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-plasma-300 transition hover:border-plasma-400"
          >
            {lang === "zh" ? "压缩（按住）" : "compress (hold)"}
          </button>
          <button
            onClick={() => (ref.current as any)?._reset()}
            className="rounded-full border border-ghost-500/30 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-ghost-300 transition hover:border-ember-400"
          >
            {lang === "zh" ? "重置 ↺" : "reset ↺"}
          </button>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-ember-500/15 bg-void-950">
        <canvas ref={ref} className="block h-[260px] w-full md:h-[300px]" />
      </div>

      {/* live entropy meter */}
      <div className="mt-4 flex items-center gap-4">
        <span className="mono shrink-0 text-[0.66rem] uppercase tracking-wider text-ghost-500">
          {lang === "zh" ? "熵 S" : "entropy S"}
        </span>
        <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-void-700">
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${pct}%`, background: "linear-gradient(90deg,#f97316,#ff9e2c,#2de2d6)", boxShadow: "0 0 12px rgba(255,158,44,0.5)" }}
          />
          <div className="absolute top-0 h-full w-px bg-ghost-100/60" style={{ left: `${peakPct}%` }} title="peak" />
        </div>
        <span className="mono w-12 text-right text-sm text-ember-300">{pct}%</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ghost-300">
        <T v={{
          en: "Released from the corner, the particles never re-gather on their own — there are vastly more ways to be spread out than packed together. That asymmetry is the entire content of the second law, and the only physical law that knows which way time runs. Hold 'compress' to herd them back; entropy falls only because you are spending work to make it fall.",
          zh: "从角落里被释放后，粒子绝不会自行重新聚拢——「散开」的方式，远远多于「挤在一起」的方式。这种不对称，就是第二定律的全部内容，也是唯一一条知道时间朝哪个方向流的物理定律。按住「压缩」把它们赶回去；熵之所以下降，仅仅因为你正花费功，去迫使它下降。",
        }} />
      </p>

      <div className="my-7 h-px rule-energy opacity-50" />

      {/* the four laws */}
      <div className="label-mono">{lang === "zh" ? "热力学四定律" : "the four laws"}</div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {THERMO_LAWS.map((l) => (
          <div key={l.n} className="flex gap-4 rounded-xl border border-ember-500/15 bg-void-900/50 p-4">
            <span className="display text-3xl text-ember-500/50">{l.n}</span>
            <div>
              <div className={`text-base text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={l.law} /></div>
              <p className="mt-1.5 text-sm leading-relaxed text-ghost-300"><T v={l.gloss} /></p>
            </div>
          </div>
        ))}
      </div>

      {/* what entropy shapes */}
      <div className="mt-7 label-mono">{lang === "zh" ? "熵塑造了什么" : "what entropy shapes"}</div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {ENTROPY_DOMAINS.map((d, i) => (
          <div key={i} className="rounded-xl p-4" style={{ background: "rgba(8,9,15,0.6)", borderTop: `2px solid ${d.accent}`, border: "1px solid rgba(255,206,130,0.1)" }}>
            <div className={`display text-base ${lang === "zh" ? "zh" : ""}`} style={{ color: d.accent }}><T v={d.name} /></div>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ghost-300"><T v={d.line} /></p>
          </div>
        ))}
      </div>
    </div>
  );
}
