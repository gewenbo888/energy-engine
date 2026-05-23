"use client";

import { T, useLang } from "./lang";
import { CAPACITIES } from "./content";

const SERIES = [
  { key: "pre" as const, label: { en: "Pre-industrial", zh: "前工业" }, color: "#736d61" },
  { key: "industrial" as const, label: { en: "Industrial", zh: "工业" }, color: "#ff9e2c" },
  { key: "frontier" as const, label: { en: "Frontier / projected", zh: "前沿 / 推想" }, color: "#2de2d6" },
];

export default function CivEnergyModel() {
  const { lang } = useLang();
  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* the formula */}
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-center">
        <span className="display text-xl text-ghost-50 md:text-2xl">{lang === "zh" ? "文明能量容量" : "Civilization Energy Capacity"}</span>
        <span className="display text-xl text-ember-400 md:text-2xl">=</span>
        {CAPACITIES.map((c, i) => (
          <span key={c.sym} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-ember-500/30 bg-void-900 mono text-ember-300">{c.sym}</span>
            {i < CAPACITIES.length - 1 && <span className="ember-text display text-lg">+</span>}
          </span>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ghost-500">
        <T v={{
          en: "A working definition: a civilization's ceiling is not set by any one term but by the product of seven — how much energy it can capture, store, move, compute with, wring work from, build at scale, and coordinate. Every energy revolution is a jump in one or more of these terms.",
          zh: "一个可操作的定义：一个文明的上限，不由任何单一项决定，而取决于七项之积——它能捕获、储存、运送、用以计算、从中榨取功、规模化建造，并加以协调的能量有多少。每一次能量革命，都是其中一项或数项的跃升。",
        }} />
      </p>

      <div className="mt-7 h-px rule-energy opacity-50" />

      {/* legend */}
      <div className="mt-6 mb-4 flex flex-wrap justify-center gap-5">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-2 text-sm text-ghost-300">
            <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} /><T v={s.label} />
          </span>
        ))}
      </div>

      {/* grouped capacity bars */}
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {CAPACITIES.map((c) => (
          <div key={c.sym}>
            <div className="flex items-baseline justify-between">
              <span className={`text-sm text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}>
                <span className="mono mr-2 text-ember-400">{c.sym}</span><T v={c.name} />
              </span>
              <span className="text-[0.68rem] text-ghost-500"><T v={c.gloss} /></span>
            </div>
            <div className="mt-2 space-y-1">
              {SERIES.map((s) => (
                <div key={s.key} className="flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-void-700">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c[s.key]}%`, background: s.color, boxShadow: `0 0 8px ${s.color}66` }} />
                  </div>
                  <span className="mono w-7 text-right text-[0.6rem] text-ghost-500">{c[s.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
