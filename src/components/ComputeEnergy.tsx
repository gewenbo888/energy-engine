"use client";

import { T, useLang } from "./lang";
import { COMPUTE_FACTS } from "./content";

/* ── physical anchors (joules / watts) on a shared log scale ── */
const LANDAUER = 3e-21; // kT·ln2 at room temp, J per bit erased
const REAL_CHIP = 3e-15; // ~10^6 × the Landauer floor, J per bit (today)

const BRAIN_W = 20; // human brain, watts
const DC_W = 1e8; // a large data center, watts

/** position (0..1) of a value on a log axis between lo and hi */
function logPos(v: number, lo: number, hi: number) {
  const p = (Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo));
  return Math.max(0, Math.min(1, p));
}

export default function ComputeEnergy() {
  const { lang } = useLang();

  // energy-per-bit axis: one decade of pad on each side
  const axLo = LANDAUER / 10;
  const axHi = REAL_CHIP * 10;
  const floorPos = logPos(LANDAUER, axLo, axHi);
  const todayPos = logPos(REAL_CHIP, axLo, axHi);

  // power axis (brain vs data center)
  const pwLo = BRAIN_W / 4;
  const pwHi = DC_W * 1.4;
  const brainW = logPos(BRAIN_W, pwLo, pwHi);
  const dcW = logPos(DC_W, pwLo, pwHi);

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* header */}
      <div className="label-mono">{lang === "zh" ? "计算的热力学代价" : "THE THERMODYNAMIC PRICE OF COMPUTE"}</div>
      <h3 className={`display mt-1 text-2xl text-ghost-50 md:text-3xl ${lang === "zh" ? "zh" : ""}`}>
        <T v={{ en: "Every thought has a heat bill", zh: "每一次思考都有一张热账单" }} />
      </h3>

      <div className="my-7 h-px rule-energy" />

      {/* instrument-panel column of facts */}
      <div className="space-y-3">
        {COMPUTE_FACTS.map((f) => (
          <div
            key={f.metric.en}
            className="grid items-center gap-2 rounded-lg border border-l-2 bg-void-800/70 p-4 transition hover:bg-void-700/60 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:gap-5"
            style={{ borderColor: "rgba(255,255,255,0.06)", borderLeftColor: f.accent }}
          >
            <div>
              <div className={`text-sm text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}>
                <T v={f.metric} />
              </div>
              <div className="mono mt-1 text-base" style={{ color: f.accent }}>
                <T v={f.value} />
              </div>
            </div>
            <p className="text-[0.78rem] leading-relaxed text-ghost-300">
              <T v={f.gloss} />
            </p>
          </div>
        ))}
      </div>

      <div className="my-8 h-px rule-energy opacity-70" />

      {/* ── visual 1: energy-per-bit headroom bar (log scale) ── */}
      <div className="rounded-xl border border-plasma-500/20 bg-void-900/60 p-5">
        <div className="flex items-baseline justify-between">
          <span className="label-mono text-plasma-300">{lang === "zh" ? "每比特能量 · 对数标度" : "ENERGY PER BIT · LOG SCALE"}</span>
          <span className="mono text-[0.6rem] text-ghost-500">~10⁶×</span>
        </div>

        <div className="relative mt-7 h-3 w-full rounded-full bg-void-700">
          {/* gradient fill from floor to today = the wasted headroom */}
          <div
            className="absolute inset-y-0 rounded-full"
            style={{
              left: `${floorPos * 100}%`,
              width: `${(todayPos - floorPos) * 100}%`,
              background: "linear-gradient(90deg, rgba(45,226,214,0.55), rgba(249,115,22,0.7))",
            }}
          />
          {/* floor marker */}
          <div className="absolute -top-1.5 h-6 w-[2px] bg-plasma-400 pulse" style={{ left: `${floorPos * 100}%` }} />
          {/* today marker */}
          <div className="absolute -top-1.5 h-6 w-[2px] bg-ember-500" style={{ left: `${todayPos * 100}%` }} />
        </div>

        <div className="relative mt-3 h-9 text-[0.68rem]">
          <div className="absolute -translate-x-1/2 text-center" style={{ left: `${floorPos * 100}%` }}>
            <div className="mono text-plasma-300">3×10⁻²¹ J</div>
            <div className={`text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>
              <T v={{ en: "Landauer floor", zh: "兰道尔下限" }} />
            </div>
          </div>
          <div className="absolute -translate-x-1/2 text-center" style={{ left: `${todayPos * 100}%` }}>
            <div className="mono text-ember-300">~10⁻¹⁵ J</div>
            <div className={`text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>
              <T v={{ en: "chips today", zh: "当今芯片" }} />
            </div>
          </div>
        </div>

        <p className="mt-3 text-[0.74rem] leading-relaxed text-ghost-300">
          <T v={{
            en: "The shaded gap is six orders of magnitude of waste heat — and the headroom physics still permits before computation hits its thermodynamic floor.",
            zh: "阴影区是六个数量级的废热——也是在计算撞上其热力学下限之前，物理学仍允许的余量。",
          }} />
        </p>
      </div>

      {/* ── visual 2: brain vs data center power (log width) ── */}
      <div className="mt-5 rounded-xl border border-ember-500/20 bg-void-900/60 p-5">
        <span className="label-mono">{lang === "zh" ? "运行认知的功率 · 对数标度" : "POWER TO RUN COGNITION · LOG SCALE"}</span>
        <div className="mt-4 space-y-4">
          {[
            { label: { en: "Human brain", zh: "人脑" }, val: { en: "20 W", zh: "20 瓦" }, pos: brainW, color: "#ff9e2c" },
            { label: { en: "A large data center", zh: "一座大型数据中心" }, val: { en: "~100 MW", zh: "约 100 兆瓦" }, pos: dcW, color: "#c861ff" },
          ].map((b) => (
            <div key={b.label.en}>
              <div className="flex items-baseline justify-between text-[0.74rem]">
                <span className={`text-ghost-100 ${lang === "zh" ? "zh" : ""}`}><T v={b.label} /></span>
                <span className="mono" style={{ color: b.color }}><T v={b.val} /></span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-void-700">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${b.pos * 100}%`, background: b.color, boxShadow: `0 0 10px ${b.color}88` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[0.74rem] leading-relaxed text-ghost-300">
          <T v={{
            en: "Bar width is logarithmic: a hyperscale data center burns roughly five million times the brain's power — yet the brain still out-reasons it per watt.",
            zh: "条宽为对数：一座超大规模数据中心消耗约为人脑五百万倍的功率——而单位功率下，人脑的推理仍然更胜一筹。",
          }} />
        </p>
      </div>
    </div>
  );
}
