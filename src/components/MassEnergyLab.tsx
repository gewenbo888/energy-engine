"use client";

import { useMemo, useState } from "react";
import { T, useLang } from "./lang";
import { ENERGY_FORMS, MASS_PRESETS, ENERGY_REFS } from "./content";

const C = 299_792_458; // speed of light, m/s
const C2 = C * C;

// log slider mapping: 0..1000 -> 1e-9 .. 100 kg
const LOG_MIN = -9; // 1e-9 kg
const LOG_MAX = 2; //  1e2 kg = 100 kg
const STEPS = 1000;

const sliderToMass = (s: number) => Math.pow(10, LOG_MIN + (s / STEPS) * (LOG_MAX - LOG_MIN));
const massToSlider = (kg: number) =>
  Math.round(((Math.log10(kg) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * STEPS);

const SUP: Record<string, string> = {
  "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};
const sup = (n: number) =>
  String(n)
    .split("")
    .map((ch) => SUP[ch] ?? ch)
    .join("");

/** Trim trailing zeros only after a decimal point: "100"→"100", "1.50"→"1.5". */
const trim = (s: string) => (s.includes(".") ? s.replace(/\.?0+$/, "") : s);

/** "1.0 g", "70 kg", "5.0×10⁻⁸ kg" — pretty mass formatting. */
function fmtMass(kg: number): { mantissa: string; unit: string; sci?: string } {
  if (kg >= 1) return { mantissa: trim(kg.toPrecision(kg >= 10 ? 3 : 2)), unit: "kg" };
  const g = kg * 1000;
  if (g >= 0.1 && g < 1000) {
    return { mantissa: trim(g >= 10 ? g.toPrecision(3) : g.toPrecision(2)), unit: "g" };
  }
  // fall back to scientific notation in kg
  const exp = Math.floor(Math.log10(kg));
  const man = kg / Math.pow(10, exp);
  return { mantissa: man.toFixed(1), unit: "kg", sci: `×10${sup(exp)}` };
}

/** Split a joule value into mantissa + exponent for big-number display. */
function fmtJoules(j: number): { mantissa: string; exp: number } {
  if (j <= 0) return { mantissa: "0", exp: 0 };
  const exp = Math.floor(Math.log10(j));
  const man = j / Math.pow(10, exp);
  return { mantissa: man.toFixed(2), exp };
}

/** Closest reference energy in LOG space + the ratio E / ref. */
function closestRef(j: number) {
  const lj = Math.log10(j);
  let best = ENERGY_REFS[0];
  let bestD = Infinity;
  for (const r of ENERGY_REFS) {
    const d = Math.abs(Math.log10(r.joules) - lj);
    if (d < bestD) { bestD = d; best = r; }
  }
  const ratio = j / best.joules;
  return { ref: best, ratio };
}

function fmtRatio(r: number): string {
  if (r >= 1000 || r < 0.001) {
    const exp = Math.floor(Math.log10(r));
    const man = r / Math.pow(10, exp);
    return `${man.toFixed(1)}×10${sup(exp)}`;
  }
  if (r >= 100) return r.toFixed(0);
  if (r >= 10) return r.toFixed(1);
  return r.toFixed(r < 1 ? 3 : 2);
}

export default function MassEnergyLab() {
  const { lang } = useLang();
  const [slider, setSlider] = useState(() => massToSlider(1e-3)); // default ~1 g

  const mass = useMemo(() => sliderToMass(slider), [slider]);
  const energy = mass * C2;
  const m = fmtMass(mass);
  const e = fmtJoules(energy);
  const { ref, ratio } = closestRef(energy);

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* ── header: the equation ───────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="label-mono">E = m c²</div>
          <h3 className={`display mt-1 text-2xl text-ghost-50 md:text-3xl ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "The Mass–Energy Lab", zh: "质能实验室" }} />
          </h3>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-ghost-300">
          <T v={{
            en: "Every gram is a frozen reservoir of energy. Slide the mass and watch what its rest energy could unleash.",
            zh: "每一克都是被冻结的能量水库。拖动质量，看它的静能足以释放出什么。",
          }} />
        </p>
      </div>

      {/* ── calculator ─────────────────────────────────────── */}
      <div className="mt-7 grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* input column */}
        <div>
          <div className="flex items-baseline justify-between">
            <span className="label-mono text-plasma-300">{lang === "zh" ? "质量 m" : "MASS  m"}</span>
            <span className="mono text-lg text-plasma-300">
              {m.mantissa}{m.sci && <span className="text-sm text-plasma-400/80">{m.sci}</span>}
              <span className="ml-1 text-sm text-ghost-500">{m.unit}</span>
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={STEPS}
            value={slider}
            onChange={(ev) => setSlider(Number(ev.target.value))}
            aria-label="mass"
            className="mt-3 w-full cursor-pointer appearance-none rounded-full bg-void-700 accent-ember-500
                       [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none
                       [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ember-400
                       [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(255,158,44,0.9)]"
            style={{ height: 6 }}
          />
          <div className="mt-1 flex justify-between mono text-[0.6rem] text-ghost-500">
            <span>10⁻⁹ kg</span>
            <span>1 g</span>
            <span>100 kg</span>
          </div>

          {/* preset chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {MASS_PRESETS.map((p) => {
              const active = Math.abs(massToSlider(p.kg) - slider) < 6;
              return (
                <button
                  key={p.label.en}
                  onClick={() => setSlider(massToSlider(p.kg))}
                  className={`rounded-full border px-3 py-1 text-[0.7rem] transition ${
                    active
                      ? "border-ember-500/60 bg-ember-500/15 text-ember-300"
                      : "border-ghost-500/20 text-ghost-300 hover:border-ember-500/40 hover:text-ember-400"
                  } ${lang === "zh" ? "zh" : ""}`}
                >
                  <T v={p.label} />
                </button>
              );
            })}
          </div>
        </div>

        {/* output column — the big glowing number */}
        <div className="rounded-xl border border-ember-500/20 bg-void-900/60 p-5 text-center">
          <div className="label-mono">{lang === "zh" ? "释放的能量 E" : "ENERGY RELEASED  E"}</div>
          <div key={`${e.mantissa}-${e.exp}`} className="lang-fade mt-2">
            <span className="ember-text mono text-4xl font-bold tabular-nums md:text-5xl">
              {e.mantissa}
            </span>
            <span className="ember-text mono ml-2 text-2xl md:text-3xl">
              ×10<span className="align-super text-lg md:text-xl">{e.exp}</span>
            </span>
            <span className="ml-2 text-xl text-ghost-300 md:text-2xl">J</span>
          </div>

          <div className="mx-auto my-4 h-px w-2/3 rule-energy opacity-60" />

          <div key={`${ref.label.en}-${ratio.toFixed(4)}`} className="lang-fade">
            <span className="text-sm text-ghost-300">≈ </span>
            <span className="mono text-lg text-plasma-300">{fmtRatio(ratio)}×</span>
            <span className={`ml-1 text-sm text-ghost-100 ${lang === "zh" ? "zh" : ""}`}>
              <T v={ref.label} />
            </span>
          </div>
        </div>
      </div>

      {/* ── divider ────────────────────────────────────────── */}
      <div className="my-9 h-px rule-energy" />

      {/* ── the eight forms of energy ──────────────────────── */}
      <div className="mb-5">
        <div className="label-mono">{lang === "zh" ? "能量的诸形态" : "FORMS OF ENERGY"}</div>
        <h4 className={`display mt-1 text-lg text-ghost-100 ${lang === "zh" ? "zh" : ""}`}>
          <T v={{ en: "One quantity, eight disguises", zh: "同一个量，八副面孔" }} />
        </h4>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ENERGY_FORMS.map((f) => (
          <div
            key={f.sym}
            className="rounded-lg border border-t-2 bg-void-800/70 p-4 transition hover:bg-void-700/60"
            style={{ borderColor: "rgba(255,255,255,0.06)", borderTopColor: f.accent }}
          >
            <div className="flex items-baseline justify-between">
              <span className="mono text-3xl font-bold leading-none" style={{ color: f.accent }}>
                {f.sym}
              </span>
              <span className="mono text-xs text-ghost-500">{f.formula}</span>
            </div>
            <div className={`mt-3 text-sm text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}>
              <T v={f.name} />
            </div>
            <p className="mt-1.5 text-[0.72rem] leading-relaxed text-ghost-300">
              <T v={f.gloss} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
