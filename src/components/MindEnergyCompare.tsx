"use client";

import { T, useLang } from "./lang";
import { MIND_ENTITIES } from "./content";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const toSuper = (n: number) =>
  (n < 0 ? "⁻" : "") +
  Math.abs(n)
    .toString()
    .split("")
    .map((d) => SUP[+d])
    .join("");

/** Scientific where huge — "1×10⁻⁹ W", "20 W", "3.8×10²⁶ W". */
function fmtWatts(w: number): string {
  if (w >= 1 && w < 1e3) return `${w} W`;
  const exp = Math.floor(Math.log10(w));
  const mant = w / 10 ** exp;
  const m = Math.abs(mant - 1) < 1e-9 ? "1" : `${+mant.toFixed(1)}`;
  return `${m}×10${toSuper(exp)} W`;
}

// log range across MIND_ENTITIES: 1e-9 (neuron) .. 3.8e26 (star)
const LO = -9;
const HI = Math.log10(3.8e26); // ≈ 26.58
const span = HI - LO; // ≈ 35.58 orders of magnitude
const logFrac = (w: number) => (Math.log10(w) - LO) / span; // 0..1

export default function MindEnergyCompare() {
  const { lang } = useLang();
  const zh = lang === "zh";

  return (
    <div className="holo grid-bg rounded-2xl p-5 md:p-8">
      {/* header */}
      <div className="mb-2 flex items-center gap-3">
        <span className="label-mono">{zh ? "心智即熔炉" : "EVERY MIND IS A FURNACE"}</span>
        <span className="h-px flex-1 rule-energy opacity-50" />
      </div>
      <p className="mb-8 max-w-2xl text-xs leading-relaxed text-ghost-500">
        <T
          v={{
            en: "A neuron sips a billionth of a watt; a star pours out 10²⁶. Across thirty-five orders of magnitude, the same thing recurs — energy organized into something that processes the world.",
            zh: "一个神经元只啜饮十亿分之一瓦；一颗恒星倾泻 10²⁶ 瓦。横跨三十五个数量级，同一件事不断重演——能量被组织成某种能够处理世界的东西。",
          }}
        />
      </p>

      {/* ascending log-scale ladder */}
      <div className="space-y-5">
        {MIND_ENTITIES.map((e, i) => {
          const frac = logFrac(e.watts);
          const isStar = i === MIND_ENTITIES.length - 1;
          const exp = Math.round(Math.log10(e.watts));
          return (
            <div key={e.name.en} className={isStar ? "rise-in" : undefined}>
              <div className="flex items-baseline justify-between gap-3">
                <span
                  className={`text-ghost-100 ${zh ? "zh" : "display"} ${isStar ? "text-lg" : "text-sm"}`}
                  style={
                    isStar
                      ? { color: e.accent, textShadow: `0 0 22px ${e.accent}99` }
                      : undefined
                  }
                >
                  <T v={e.name} />
                </span>
                <span
                  className="mono shrink-0 text-[0.72rem]"
                  style={{ color: e.accent }}
                >
                  {fmtWatts(e.watts)}
                </span>
              </div>

              {/* bar — length ∝ log10(watts) */}
              <div className="relative mt-1.5">
                <div
                  className={`w-full overflow-hidden rounded-full bg-void-700 ${isStar ? "h-5" : "h-3"}`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${isStar ? "pulse" : ""}`}
                    style={{
                      width: `${Math.max(frac * 100, 3)}%`,
                      background: isStar
                        ? `linear-gradient(90deg, ${e.accent}, #fff7ec)`
                        : `linear-gradient(90deg, ${e.accent}55, ${e.accent})`,
                      boxShadow: `0 0 ${isStar ? 26 : 12}px -2px ${e.accent}`,
                    }}
                  />
                </div>
                {/* order-of-magnitude tick on the bar */}
                <span
                  className="mono pointer-events-none absolute -top-0.5 text-[0.55rem] text-void-950"
                  style={{ left: `calc(${Math.max(frac * 100, 3)}% - 1.6rem)`, mixBlendMode: "screen", color: "#05060b" }}
                >
                  10{toSuper(exp)}
                </span>
              </div>

              <p className="mt-1 text-[0.66rem] leading-snug text-ghost-300">
                <T v={e.gloss} />
              </p>
            </div>
          );
        })}
      </div>

      {/* climax caption */}
      <div className="mt-9 h-px rule-energy" />
      <p className="mt-5 text-center text-sm leading-relaxed text-ghost-200">
        <T
          v={{
            en: "Thirty-five orders of magnitude separate a neuron from a star — yet every one is the same act: energy, organized, doing work on the world.",
            zh: "三十五个数量级，将一个神经元与一颗恒星分开——然而每一个都是同一种行为：被组织起来的能量，对世界做功。",
          }}
          className="text-ghost-100"
        />
      </p>
      <p className="mono mt-3 text-center text-[0.6rem] tracking-widest text-ember-300/70">
        {zh ? "10⁻⁹ W  →  3.8×10²⁶ W" : "10⁻⁹ W  →  3.8×10²⁶ W"}
      </p>
    </div>
  );
}
