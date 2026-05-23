"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { EPOCHS } from "./content";

export default function UnderstandingLadder() {
  const { lang } = useLang();
  const [active, setActive] = useState(EPOCHS.length - 1);
  const n = EPOCHS.length;
  const W = 1040, Hh = 380, padX = 64, padY = 56;
  const stepX = (W - padX * 2) / (n - 1);
  const xy = (i: number) => ({
    x: padX + i * stepX,
    y: Hh - padY - ((Hh - padY * 2) * i) / (n - 1),
  });
  const path = EPOCHS.map((_, i) => {
    const p = xy(i);
    return `${i === 0 ? "M" : "L"}${p.x},${p.y}`;
  }).join(" ");
  const cur = EPOCHS[active];

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="label-mono">Understanding of Energy · 对能量的理解</div>
          <div className={`display mt-1 text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "Nine steps from fire to the vacuum", zh: "从火到真空的九级阶梯" }} />
          </div>
        </div>
        <div className="rule-energy h-px w-32 self-center opacity-70" />
      </div>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${Hh}`} className="min-w-[720px] w-full" style={{ height: "auto" }}>
          <defs>
            <linearGradient id="ulSpine" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="48%" stopColor="#2de2d6" />
              <stop offset="100%" stopColor="#c861ff" />
            </linearGradient>
            <filter id="ulGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* baseline grid */}
          {[0.25, 0.5, 0.75].map((g) => (
            <line
              key={g}
              x1={padX}
              y1={padY + (Hh - padY * 2) * g}
              x2={W - padX}
              y2={padY + (Hh - padY * 2) * g}
              stroke="rgba(255,206,130,0.05)"
              strokeWidth={1}
            />
          ))}

          {/* ascending spine */}
          <path d={path} fill="none" stroke="url(#ulSpine)" strokeWidth={9} opacity={0.12} />
          <path d={path} fill="none" stroke="url(#ulSpine)" strokeWidth={2.4} className="flow" opacity={0.95} />

          {/* nodes */}
          {EPOCHS.map((ep, i) => {
            const p = xy(i);
            const on = i === active;
            return (
              <g
                key={ep.key}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="cursor-pointer"
              >
                <circle cx={p.x} cy={p.y} r={on ? 26 : 16} fill={ep.accent} opacity={on ? 0.18 : 0.07} />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={on ? 8 : 5}
                  fill={ep.accent}
                  filter={on ? "url(#ulGlow)" : undefined}
                />
                <circle cx={p.x} cy={p.y} r={on ? 8 : 5} fill="none" stroke="#05060b" strokeWidth={1.4} />
                <text
                  x={p.x}
                  y={p.y - 24}
                  textAnchor="middle"
                  className="mono"
                  fontSize={10.5}
                  fill={on ? ep.accent : "#736d61"}
                >
                  {ep.era[lang]}
                </text>
                <text
                  x={p.x}
                  y={Hh - 16}
                  textAnchor="middle"
                  fontSize={12}
                  fill={on ? "#f0ece3" : "#a39c8d"}
                  className={lang === "zh" ? "zh" : "display"}
                  style={{ fontWeight: 600 }}
                >
                  {ep.name[lang]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* detail panel */}
      <div
        key={active}
        className="lang-fade mt-4 flex items-start gap-3 rounded-xl border bg-void-900/60 p-4"
        style={{ borderColor: `${cur.accent}33` }}
      >
        <span
          className="mt-1 h-3 w-3 shrink-0 rounded-full"
          style={{ background: cur.accent, boxShadow: `0 0 14px ${cur.accent}` }}
        />
        <div>
          <div className="mono text-[0.7rem] uppercase tracking-wider" style={{ color: cur.accent }}>
            {cur.era[lang]}
          </div>
          <div className={`display mt-0.5 text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
            <T v={cur.name} />
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ghost-300">
            <T v={cur.gain} />
          </p>
        </div>
      </div>
    </div>
  );
}
