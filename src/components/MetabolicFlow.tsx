"use client";

import { T, useLang } from "./lang";
import { BIO_PIPELINE, POWER_ENTITIES } from "./content";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const toSuper = (n: number) =>
  (n < 0 ? "⁻" : "") +
  Math.abs(n)
    .toString()
    .split("")
    .map((d) => SUP[+d])
    .join("");

/** Format a wattage for the mono readout — e.g. "1×10⁻¹² W", "20 W", "100 MW". */
function fmtWatts(w: number): string {
  if (w >= 1e6 && w < 1e9 && Number.isInteger(w / 1e6)) return `${w / 1e6} MW`;
  if (w >= 1e3 && w < 1e6 && Number.isInteger(w / 1e3)) return `${w / 1e3} kW`;
  if (w >= 1 && w < 1e4) return `${w} W`;
  const exp = Math.floor(Math.log10(w));
  const mant = w / 10 ** exp;
  const m = Math.abs(mant - 1) < 1e-9 ? "1" : `${+mant.toFixed(1)}`;
  return `${m}×10${toSuper(exp)} W`;
}

// log range of POWER_ENTITIES: 1e-12 .. 1e8 → 20 decades
const LO = -12;
const HI = 8;
const span = HI - LO;
const logFrac = (w: number) => (Math.log10(w) - LO) / span; // 0..1

export default function MetabolicFlow() {
  const { lang } = useLang();
  const zh = lang === "zh";

  return (
    <div className="holo grid-bg rounded-2xl p-5 md:p-8">
      {/* ---- (1) tapering metabolic pipeline ---- */}
      <div className="mb-2 flex items-center gap-3">
        <span className="label-mono">{zh ? "能量管线" : "ENERGY PIPELINE"}</span>
        <span className="h-px flex-1 rule-energy opacity-50" />
      </div>
      <p className="mb-7 max-w-2xl text-xs leading-relaxed text-ghost-500">
        <T
          v={{
            en: "Life is a current of energy, not a store of it. At every link, roughly nine-tenths is shed as heat — the pipe narrows, and what remains powers the next stage.",
            zh: "生命是一道能量之流，而非一处能量之储。在每一环节，约九成都作为热而散逸——管道随之收窄，所余者驱动下一阶段。",
          }}
        />
      </p>

      {/* desktop: tapering horizontal row · mobile: stacked */}
      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-0">
        {BIO_PIPELINE.map((s, i) => {
          // taper: each successive block is shorter (height) and the heat wisp grows
          const heightPct = 100 - i * 16; // 100,84,68,52,36
          const isLast = i === BIO_PIPELINE.length - 1;
          return (
            <div key={s.stage.en} className="flex flex-1 flex-col md:flex-row md:items-center">
              {/* stage node */}
              <div
                className="group relative flex-1 rounded-xl border bg-void-900/70 px-4 py-4 transition md:py-0"
                style={{
                  borderColor: `${s.accent}40`,
                  boxShadow: `0 0 26px -14px ${s.accent}`,
                }}
              >
                {/* tapering height bar (desktop) sits behind text */}
                <div className="hidden md:flex md:h-28 md:flex-col md:justify-center">
                  <div
                    className="mx-auto w-full rounded-md"
                    style={{
                      height: `${heightPct}%`,
                      background: `linear-gradient(180deg, ${s.accent}30, ${s.accent}08)`,
                      borderTop: `2px solid ${s.accent}`,
                    }}
                  />
                </div>
                <div className="md:absolute md:inset-0 md:flex md:flex-col md:justify-center md:px-4">
                  <div
                    className={`text-base leading-tight ${zh ? "zh" : "display"}`}
                    style={{ color: s.accent, textShadow: `0 0 18px ${s.accent}66` }}
                  >
                    <T v={s.stage} />
                  </div>
                  <div className="mono mt-1 text-[0.62rem] text-ghost-300/90">
                    <T v={s.carrier} />
                  </div>
                  <p className="mt-1.5 text-[0.66rem] leading-snug text-ghost-300">
                    <T v={s.note} />
                  </p>
                </div>

                {/* heat-lost wisp — grows down the chain */}
                {!isLast && (
                  <div className="pointer-events-none absolute -bottom-1 left-1/2 hidden -translate-x-1/2 md:block">
                    <span
                      className="label-mono drift block whitespace-nowrap"
                      style={{
                        color: "#f97316",
                        opacity: 0.25 + i * 0.16,
                        fontSize: "0.5rem",
                      }}
                    >
                      ↟ {zh ? "热散失" : "heat lost"}
                    </span>
                  </div>
                )}
              </div>

              {/* flowing connector arrow */}
              {!isLast && (
                <div className="flex justify-center py-1 md:w-10 md:py-0">
                  <svg viewBox="0 0 40 24" className="h-5 w-9 rotate-90 md:rotate-0" aria-hidden>
                    <defs>
                      <linearGradient id={`flow-${i}`} x1="0" x2="1">
                        <stop offset="0" stopColor={s.accent} />
                        <stop offset="1" stopColor={BIO_PIPELINE[i + 1].accent} />
                      </linearGradient>
                    </defs>
                    <line
                      x1="2"
                      y1="12"
                      x2="30"
                      y2="12"
                      stroke={`url(#flow-${i})`}
                      strokeWidth="2"
                      className="flow"
                    />
                    <path d="M28 6 L38 12 L28 18 Z" fill={BIO_PIPELINE[i + 1].accent} />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ---- divider ---- */}
      <div className="my-9 h-px rule-energy" />

      {/* ---- (2) log-scale power bars ---- */}
      <div className="mb-2 flex items-center gap-3">
        <span className="label-mono">{zh ? "功率谱 · 对数刻度" : "POWER SPECTRUM · LOG SCALE"}</span>
      </div>
      <p className="mb-6 max-w-2xl text-xs leading-relaxed text-ghost-500">
        <T
          v={{
            en: "From a single cell to an AI campus, metabolic power spans twenty orders of magnitude. On a log scale, every engine of life and industry fits on one ruler.",
            zh: "从单个细胞到 AI 园区，代谢功率横跨二十个数量级。在对数刻度上，生命与工业的每一台引擎都落在同一把尺子上。",
          }}
        />
      </p>

      <div className="space-y-4">
        {POWER_ENTITIES.map((e) => {
          const frac = logFrac(e.watts);
          return (
            <div key={e.name.en} className="group">
              <div className="flex items-baseline justify-between gap-3">
                <span className={`text-sm text-ghost-100 ${zh ? "zh" : "display"}`}>
                  <T v={e.name} />
                </span>
                <span className="mono shrink-0 text-[0.7rem] text-ember-300">{fmtWatts(e.watts)}</span>
              </div>
              <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-void-700">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.max(frac * 100, 3)}%`,
                    background: "linear-gradient(90deg, #f97316, #ff9e2c 45%, #2de2d6)",
                    boxShadow: "0 0 14px -2px rgba(45,226,214,0.5)",
                  }}
                />
              </div>
              <p className="mt-1 text-[0.66rem] leading-snug text-ghost-300 opacity-70 transition-opacity group-hover:opacity-100">
                <T v={e.gloss} />
              </p>
            </div>
          );
        })}
      </div>

      {/* axis ticks */}
      <div className="mono mt-4 flex justify-between text-[0.55rem] text-ghost-500/70">
        <span>10⁻¹² W</span>
        <span>10⁻² W</span>
        <span>10⁸ W</span>
      </div>
    </div>
  );
}
