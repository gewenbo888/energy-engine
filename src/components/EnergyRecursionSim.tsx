"use client";

import { useEffect, useState } from "react";
import { RECURSION_LAYERS } from "./content";
import { T, useLang } from "./lang";

/**
 * The recursive engine. The same transformation — capture an energy gradient,
 * spend it to build order, pass the surplus up — re-emerges at every scale, from
 * the quantum vacuum to a cosmic-scale mind. A rising signal lights each layer in
 * turn. The claim: energy organizing itself is one mechanism iterated, not many.
 */
export default function EnergyRecursionSim() {
  const { lang } = useLang();
  const n = RECURSION_LAYERS.length;
  const [step, setStep] = useState(n);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (n + 1)), 950);
    return () => clearInterval(id);
  }, [play, n]);

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="label-mono">{lang === "zh" ? "递归能量引擎" : "recursive energy engine"}</div>
          <h3 className={`mt-1 display text-2xl text-ember-300 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "One transformation, every scale", zh: "同一种转化，每一种尺度" }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPlay((p) => !p)} className="rounded-full border border-ember-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-ember-300 transition hover:border-ember-400">
            {play ? (lang === "zh" ? "暂停" : "pause") : (lang === "zh" ? "运行模拟" : "run sim")}
          </button>
          <button onClick={() => { setPlay(false); setStep((s) => (s >= n ? 1 : s + 1)); }} className="rounded-full border border-plasma-500/30 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-plasma-300 transition hover:border-plasma-400">
            {lang === "zh" ? "单步 ▸" : "step ▸"}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-2.5">
        {RECURSION_LAYERS.map((l, i) => {
          const lit = i < step;
          const cur = i === step - 1;
          return (
            <div
              key={l.k}
              className="grid grid-cols-[140px_1fr] items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-500 sm:grid-cols-[180px_1fr_1.5fr]"
              style={{
                borderColor: lit ? l.color + "66" : "rgba(255,206,130,0.08)",
                background: cur ? l.color + "16" : lit ? "rgba(255,206,130,0.03)" : "transparent",
                opacity: lit ? 1 : 0.32,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="mono text-[0.62rem] text-ghost-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full transition" style={{ background: lit ? l.color : "transparent", border: `2px solid ${l.color}`, boxShadow: cur ? `0 0 14px ${l.color}` : "none" }} />
                <span className={`display text-sm ${lang === "zh" ? "zh" : ""}`} style={{ color: lit ? l.color : "#736d61" }}><T v={l.name} /></span>
              </div>
              <div className="mono text-[0.66rem] text-ghost-300"><T v={l.scale} /></div>
              <div className="text-sm leading-snug text-ghost-200">
                <span className="text-ghost-500">{lang === "zh" ? "能量在此：" : "energy here: "}</span><T v={l.move} />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-ghost-300">
        <T v={{
          en: "Run it bottom to top. At each layer the unit changes — field, particle, star, molecule, cell, brain, society, machine, planet, sky — but the move is identical: capture a gradient of energy, spend it to build and hold a structure, and pass the surplus up to the next scale. Energy is not ten things. It is one transformation, recursing from the vacuum to a civilization learning to manage stars.",
          zh: "从下往上运行它。在每一层，单元都在变化——场、粒子、恒星、分子、细胞、大脑、社会、机器、行星、天空——但那个动作始终如一：捕获一道能量梯度，花费它去建造并维系一个结构，再把盈余传递给下一个尺度。能量，不是十样东西。它是同一种转化，从真空，一路递归到一个正学着管理恒星的文明。",
        }} />
      </p>
    </div>
  );
}
