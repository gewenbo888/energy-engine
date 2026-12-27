"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";
import PlasmaField from "./PlasmaField";
import UnderstandingLadder from "./UnderstandingLadder";
import MassEnergyLab from "./MassEnergyLab";
import EntropyEngine from "./EntropyEngine";
import StellarForge from "./StellarForge";
import MetabolicFlow from "./MetabolicFlow";
import CivEnergyTimeline from "./CivEnergyTimeline";
import ComputeEnergy from "./ComputeEnergy";
import QuantumVacuum from "./QuantumVacuum";
import KardashevScale from "./KardashevScale";
import MindEnergyCompare from "./MindEnergyCompare";
import CivEnergyModel from "./CivEnergyModel";
import EnergyRecursionSim from "./EnergyRecursionSim";

const VIS: Record<string, ReactNode> = {
  origin: <UnderstandingLadder />,
  physics: <MassEnergyLab />,
  thermo: <EntropyEngine />,
  stellar: <StellarForge />,
  bio: <MetabolicFlow />,
  civilization: <CivEnergyTimeline />,
  compute: <ComputeEnergy />,
  quantum: <QuantumVacuum />,
  future: (
    <div className="space-y-8">
      <KardashevScale />
      <FuturesGrid />
    </div>
  ),
  consciousness: (
    <div className="space-y-8">
      <MindEnergyCompare />
      <QuestionsGrid />
    </div>
  ),
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ember-500/12 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <circle cx="16" cy="16" r="4.2" fill="#ff9e2c" />
          <g stroke="#2de2d6" strokeWidth="1.3" fill="none" opacity="0.85">
            <ellipse cx="16" cy="16" rx="11" ry="4.6" transform="rotate(30 16 16)" />
            <ellipse cx="16" cy="16" rx="11" ry="4.6" transform="rotate(-30 16 16)" />
          </g>
          <circle cx="26.2" cy="10.6" r="1.7" fill="#c861ff" />
          <circle cx="5.8" cy="21.4" r="1.7" fill="#2de2d6" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Energy Engine</div>
          <div className="zh text-[0.6rem] text-ghost-500">能量引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-500 xl:flex">
        <a href="#origin" className="hover:text-ember-400">Origin</a>
        <a href="#physics" className="hover:text-ember-400">Physics</a>
        <a href="#thermo" className="hover:text-ember-400">Entropy</a>
        <a href="#stellar" className="hover:text-ember-400">Stars</a>
        <a href="#bio" className="hover:text-ember-400">Life</a>
        <a href="#civilization" className="hover:text-ember-400">Civilization</a>
        <a href="#compute" className="hover:text-ember-400">Compute</a>
        <a href="#future" className="hover:text-ember-400">Future</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-plasma-400 hover:text-ember-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><PlasmaField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of energy</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-500">
          EN · 中文 · vacuum → stars → life → civilization → computation → cosmic-scale minds
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ghost-50 md:text-8xl">
          Energy <span className="ember-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">能量引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "Energy is the one quantity the universe never loses — it only changes shape. Heat, motion, light, mass, charge, life and thought are all the same thing wearing different masks. This is the story of that single quantity: how we learned to see it, how it builds and burns the cosmos, and how the control of it has set the ceiling on every civilization.",
            zh: "能量，是宇宙永不丢失的那个量——它只改变形状。热、运动、光、质量、电荷、生命与思想，都是同一样东西戴着不同的面具。这，是关于那个唯一之量的故事：我们如何学会看见它，它如何建造并焚烧宇宙，以及对它的掌控，如何为每一个文明设定了上限。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Energy is not merely fuel. It may be the deepest dynamic principle through which matter moves, stars burn, life emerges, intelligence computes, and civilizations expand across reality.",
              zh: "能量并不仅仅是燃料。它也许是最深的动力学原理——物质借它运动，恒星借它燃烧，生命借它涌现，智能借它计算，文明借它向现实深处扩张。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-500">
          <span>10 systems · 十大系统</span>
          <span>live entropy sim · 实时熵模拟</span>
          <span>E = mc² · fusion · Landauer · Kardashev</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-ember-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-ember-500/25">{num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-plasma-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-energy opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 9 : future systems grid ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 10 : consciousness questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-flux-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-plasma-400/80"><T v={q.lens} /></p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-void-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-ember-500/12 bg-void-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-plasma-400/70 ticker inline-block">
          {(lang === "zh"
            ? "动能 · 势能 · 热 · 熵 · 辐射 · 电磁 · 化学能 · 核能 · 聚变 · 质能等价 · 零点能 · 兰道尔极限 · 戴森球 · 卡尔达肖夫 · "
            : "KINETIC · POTENTIAL · HEAT · ENTROPY · RADIATION · ELECTROMAGNETISM · CHEMICAL · NUCLEAR · FUSION · MASS-ENERGY · ZERO-POINT · LANDAUER LIMIT · DYSON SWARM · KARDASHEV · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* Meta-model */}
      <section id="model" className="relative border-t border-ember-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The anatomy of an energy civilization", zh: "一个能量文明的解剖" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "If a civilization's reach is a product of how it handles energy, then forager bands, industrial nations and any future we can imagine are simply different weightings of the same seven terms. Compare their profiles and 'progress' resolves into something measurable: which terms a society has learned to push.",
              zh: "如果一个文明的触及范围，是它处理能量之方式的乘积，那么采集部落、工业国家，乃至我们能想象的任何未来，都不过是同样七个项的不同加权。比较它们的剖面，「进步」便消解为某种可被测量之物：一个社会，已经学会推动哪些项。",
            }} />
          </p>
          <div className="mt-12"><CivEnergyModel /></div>
        </div>
      </section>

      {/* Recursive engine */}
      <section id="recursion" className="relative border-t border-ember-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Recursive engine · 递归引擎</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Run the engine, scale by scale", zh: "逐尺度地，运行这台引擎" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "The same move repeats from the quantum vacuum to a star-managing civilization: capture a gradient, spend it to build order, pass the surplus up. Let it run.",
              zh: "从量子真空，到一个管理恒星的文明，同一个动作不断重复：捕获一道梯度，花费它去建造秩序，再把盈余向上传递。让它运行起来。",
            }} />
          </p>
          <div className="mt-12"><EnergyRecursionSim /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-ember-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "Everything that happens is energy changing its mind about what shape to take.", zh: "所发生的一切，不过是能量在重新拿定主意，要以何种形状存在。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "From the fusing core of a star to the firing of a neuron to the hum of a data center, the same conserved quantity is being captured, transformed, and spent against the rising tide of entropy. Civilization advances by mastering more of it — capture, storage, transmission, computation, optimization. Energy is not merely fuel. It is the deep current through which matter moves, stars burn, life emerges, intelligence computes, and a species reaches for the sky.",
              zh: "从一颗恒星熔融的核心，到一个神经元的放电，再到一座数据中心的嗡鸣，同一个守恒之量，正被捕获、转化，并花费出去，以对抗熵不断上涨的潮水。文明的前进，靠的是掌控更多的它——捕获、储存、输送、计算、优化。能量并不仅仅是燃料。它是那道深流——物质借它运动，恒星借它燃烧，生命借它涌现，智能借它计算，而一个物种，借它伸手触向天空。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-plasma-500/25 bg-void-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-500">
              <T v={{
                en: "An educational synthesis of physics, thermodynamics, astrophysics, biology and the history of technology. Simulations are illustrative simplifications, not exact replicas of nature; figures are order-of-magnitude. It states open questions as open.",
                zh: "一份融合物理学、热力学、天体物理、生物学与技术史的教育性综述。文中的模拟为示意性的简化，并非自然的精确复刻；数字为数量级估计。它把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-energy" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-plasma-400/70">
            Energy Engine · 能量引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <section id="psyverse-sovereign-funnel" className="border-t border-ember-500/12 bg-void-950 px-6 py-12 md:px-12">
        <div className="mx-auto max-w-5xl rounded-2xl border border-ember-500/20 bg-white/[0.03] p-6 md:p-8">
          <div className="label-mono text-ghost-300 mb-2">
            <T v={{ en: "Sovereign Infrastructure", zh: "主权数字底座" }} />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-ghost-50 mb-2">
            <T v={{ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" }} />
          </h2>
          <p className="text-sm text-ghost-300 leading-relaxed mb-5">
            <T v={{ en: "After 29 days testing 86 live tools across 180 runs, however, step 1 is owning checkout: we open-sourced all 86 MCP/x402 APIs and bundled 84 self-hosted kits ($59 vs $1,796, save $1,737) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.", zh: "经过 29 天 180 轮实测 86 款在线工具，所以第 1 步是把收银台收归自有：86 个 MCP/x402 接口、84 套自托管源码包（$59 对比 $1,796，立省 $1,737）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。" }} />
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?sku=master&src=energy-engine#checkout" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/20 p-4 hover:border-white/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="text-sm md:text-base font-semibold text-ghost-50 mt-1"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?sku=sovereign-ai&src=energy-engine#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/20 p-4 hover:border-white/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "PRODUCTION BUNDLE · $59 VS $1,796", zh: "生产源码合辑 · $59 对比 $1,796" }} /></div>
              <div className="text-sm md:text-base font-semibold text-ghost-50 mt-1"><T v={{ en: "All-84-Kit Bundle (86 Tools · Save $1,737) →", zh: "84 套源码合辑（86 工具 · 立省 $1,737）→" }} /></div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-ghost-300">
            <a href="https://sovereign-ai.psyverse.fun/?src=energy-engine" target="_blank" rel="noopener noreferrer" className="hover:text-ghost-50 underline underline-offset-4"><T v={{ en: "Sovereign AI 86 Tools Hub ↗", zh: "Sovereign AI 86 工具总站 ↗" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=energy-engine" target="_blank" rel="noopener noreferrer" className="hover:text-ghost-50 underline underline-offset-4"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://psyverse.fun/payment?src=energy-engine" target="_blank" rel="noopener noreferrer" className="hover:text-ghost-50 underline underline-offset-4"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-ember-500/12 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Energy Engine</div>
            <div className="zh mt-1 text-sm text-ghost-300">能量引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-500">
              <T v={{ en: "The nature of energy, motion, transformation, thermodynamics, civilization, and cosmic dynamics.", zh: "能量、运动、转化、热力学、文明与宇宙动力学的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-ember-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://electric-civilization.psyverse.fun" className="hover:text-ember-300">Electric Civilization · 电力文明</a></li>
              <li><a href="https://steam-civilization.psyverse.fun" className="hover:text-ember-300">Steam Civilization · 蒸汽文明</a></li>
              <li><a href="https://ai-genesis.psyverse.fun" className="hover:text-ember-300">AI Genesis · AI 创世</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-plasma-400 hover:text-ember-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-energy" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function EnergyEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
