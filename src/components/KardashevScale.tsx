"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { KARDASHEV } from "./content";

/**
 * Section 9 — civilization energy scale.
 * An ascending interactive ladder of the four Kardashev rungs, climbing in
 * power from a fraction of a planet (~10¹³ W) to a galaxy (~10³⁷ W). Rung glow
 * and bar length scale with log-power to emphasize the vast leaps. The current
 * "0.7" rung is marked "you are here". Click to expand a rung's gloss.
 */

// log10 of each rung's power, read off the bilingual power label, so the bars
// span the true ~10¹³ → 10³⁷ W range.
const LOG_POW = [13.3, 17, 26, 37];
const LO = 13, HI = 37;

export default function KardashevScale() {
  const { lang } = useLang();
  const [active, setActive] = useState(0); // start on "where we are"

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="mb-5 flex items-end justify-between">
        <div className="label-mono text-flux-300/80">Kardashev scale</div>
        <div className="mono text-[0.62rem] text-ghost-500">
          10¹³ W &rarr; 10³⁷ W
        </div>
      </div>

      {/* the climb — rendered top (galactic) down to bottom (where we are) */}
      <div className="flex flex-col gap-2.5">
        {KARDASHEV.map((_, i) => i)
          .reverse()
          .map((i) => {
            const r = KARDASHEV[i];
            const on = i === active;
            const here = r.type === "0.7";
            // 0..1 position of this rung's power across the full log range
            const frac = (LOG_POW[i] - LO) / (HI - LO);
            const barW = 12 + frac * 88; // percent

            return (
              <button
                key={r.type}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group relative w-full overflow-hidden rounded-xl border bg-void-800/50 p-3.5 text-left transition md:p-4"
                style={{
                  borderColor: on ? `${r.accent}99` : "rgba(255,206,130,0.12)",
                  boxShadow: on ? `0 0 34px -10px ${r.accent}` : "none",
                }}
                aria-pressed={on}
              >
                {/* power bar — length & glow scale with log-power */}
                <div className="absolute inset-y-0 left-0 -z-0">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${barW}%`,
                      minWidth: 60,
                      background: `linear-gradient(90deg, ${r.accent}${on ? "26" : "14"}, transparent)`,
                      filter: on ? `drop-shadow(0 0 18px ${r.accent})` : "none",
                    }}
                  />
                </div>

                <div className="relative z-10 flex items-center gap-4">
                  {/* big mono type badge */}
                  <div
                    className="mono shrink-0 text-2xl font-bold tabular-nums md:text-3xl"
                    style={{
                      color: r.accent,
                      textShadow: on ? `0 0 22px ${r.accent}` : `0 0 10px ${r.accent}66`,
                    }}
                  >
                    {r.type}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span
                        className={`text-[0.95rem] text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}
                      >
                        {r.label[lang]}
                      </span>
                      {here && (
                        <span
                          className="label-mono pulse rounded-full px-2 py-0.5"
                          style={{ color: r.accent, border: `1px solid ${r.accent}55` }}
                        >
                          <T v={{ en: "you are here", zh: "你在这里" }} />
                        </span>
                      )}
                    </div>
                    <div className="mono mt-0.5 text-xs text-ghost-300">{r.power[lang]}</div>
                  </div>

                  {/* rung dot */}
                  <span
                    className="shrink-0 rounded-full transition-all"
                    style={{
                      width: on ? 11 : 7,
                      height: on ? 11 : 7,
                      background: r.accent,
                      boxShadow: `0 0 ${on ? 16 : 8}px ${r.accent}`,
                    }}
                  />
                </div>
              </button>
            );
          })}
      </div>

      {/* expanded gloss for the active rung */}
      <div
        key={active}
        className="lang-fade mt-4 flex items-start gap-3 rounded-xl border bg-void-900/70 p-4"
        style={{ borderColor: `${KARDASHEV[active].accent}33` }}
      >
        <span
          className="mt-1 h-3 w-3 shrink-0 rounded-full"
          style={{ background: KARDASHEV[active].accent, boxShadow: `0 0 12px ${KARDASHEV[active].accent}` }}
        />
        <div>
          <div className={`display text-base text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
            <span className="mono mr-2" style={{ color: KARDASHEV[active].accent }}>
              {KARDASHEV[active].type}
            </span>
            <T v={KARDASHEV[active].label} />
            <span className="mono ml-2 text-ghost-500">· {KARDASHEV[active].power[lang]}</span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-ghost-300">
            <T v={KARDASHEV[active].gloss} />
          </p>
        </div>
      </div>

      <p className={`mt-4 text-center text-xs text-ghost-500 ${lang === "zh" ? "zh" : "mono"}`}>
        <T
          v={{
            en: "From a fraction of a planet, to a star, to a galaxy.",
            zh: "从一颗行星的零头，到一颗恒星，再到整个星系。",
          }}
        />
      </p>
    </div>
  );
}
