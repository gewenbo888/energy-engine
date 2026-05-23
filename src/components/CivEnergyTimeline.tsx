"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { ENERGY_TIMELINE, SOURCE_LABEL, PER_CAPITA, EnergyEra } from "./content";

const SOURCE_COLOR: Record<EnergyEra["source"], string> = {
  bio: "#5cf0e6",
  wind: "#9bf7f0",
  fossil: "#f97316",
  electric: "#ff9e2c",
  nuclear: "#c861ff",
  info: "#2de2d6",
};

function fmtWatts(w: number) {
  return `${w.toLocaleString("en-US")} W`;
}

export default function CivEnergyTimeline() {
  const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const sources = Object.keys(SOURCE_LABEL) as EnergyEra["source"][];
  const maxW = Math.max(...PER_CAPITA.map((p) => p.watts));

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* ============ block A — vertical timeline ============ */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="label-mono">Energy Revolutions · 能量革命</div>
          <div className={`display mt-1 text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "Ten transitions that re-set the ceiling", zh: "十次重设上限的转型" }} />
          </div>
        </div>
        {/* source legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {sources.map((s) => (
            <span
              key={s}
              className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-wider text-ghost-300"
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: SOURCE_COLOR[s] }} />
              <T v={SOURCE_LABEL[s]} />
            </span>
          ))}
        </div>
      </div>

      <div className="relative">
        {/* glowing left rail */}
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-ember-500/55 via-plasma-500/40 to-flux-500/55" />
        <div className="space-y-3">
          {ENERGY_TIMELINE.map((e, i) => {
            const c = SOURCE_COLOR[e.source];
            const isOpen = open === i;
            return (
              <div key={i} className="relative pl-8">
                {/* dot */}
                <span
                  className="absolute left-0 top-3.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-void-950"
                  style={{ background: c, boxShadow: `0 0 11px ${c}` }}
                />
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="holo block w-full rounded-xl p-4 text-left transition"
                  style={{ borderColor: isOpen ? c : undefined }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono text-sm" style={{ color: c }}>
                      {e.year[lang]}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-wider"
                      style={{ color: c, background: `${c}1a`, border: `1px solid ${c}40` }}
                    >
                      <T v={SOURCE_LABEL[e.source]} />
                    </span>
                  </div>
                  <div className={`mt-1 display text-base text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
                    <T v={e.title} />
                  </div>
                  {isOpen && (
                    <p className="mt-2 text-sm leading-relaxed text-ghost-300 lang-fade">
                      <T v={e.note} />
                    </p>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* divider */}
      <div className="rule-energy my-7 h-px w-full" />

      {/* ============ block B — per-capita bar chart ============ */}
      <div className="mb-4">
        <div className="label-mono">Power per Person · 人均功率</div>
        <div className={`display mt-1 text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
          <T
            v={{
              en: "Power commanded per person · 人均可调遣功率",
              zh: "人均可调遣功率 · Power commanded per person",
            }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {PER_CAPITA.map((p, i) => {
          const pct = (p.watts / maxW) * 100;
          return (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`w-28 shrink-0 text-right text-sm text-ghost-200 ${lang === "zh" ? "zh" : ""}`}
              >
                {p.era[lang]}
              </div>
              <div className="relative h-7 flex-1 overflow-hidden rounded-md bg-void-700/60">
                <div
                  className="lang-fade flex h-full items-center rounded-md bg-gradient-to-r from-ember-600 via-ember-500 to-ember-400 pl-2.5"
                  style={{
                    width: `${Math.max(pct, 8)}%`,
                    boxShadow: "0 0 22px -6px rgba(255,158,44,0.7)",
                  }}
                >
                  <span className="mono text-[0.72rem] font-semibold text-void-950">
                    {fmtWatts(p.watts)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-[0.7rem] leading-relaxed text-ghost-500">
        <T
          v={{
            en: "Total primary energy per capita, watts. The modern citizen commands ~35× a forager.",
            zh: "人均一次能源总量（瓦）。现代公民所调遣的能量，约为采集者的 35 倍。",
          }}
        />
      </p>
    </div>
  );
}
