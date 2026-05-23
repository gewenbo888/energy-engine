import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin",
    title: { en: "The Origin of Energy", zh: "能量的起源" },
    sub: { en: "How humanity learned to see the one quantity that never changes", zh: "人类如何学会看见那个永不改变的量" },
    body: {
      en: "For most of history there was no such thing as 'energy'. There was fire, and motion, and the strain of a muscle — and no reason to think they were the same. The discovery that heat, work, light, electricity and chemical change are interconvertible forms of a single conserved quantity took two and a half centuries, from the first heat engines to relativity. Energy is not a substance you can point to. It is an abstraction so deep that the universe seems to obey it: in any closed system, the total never changes — it only changes shape.",
      zh: "在历史的大部分时间里，并不存在「能量」这种东西。有火，有运动，有肌肉的酸胀——却没有理由认为它们是同一回事。热、功、光、电与化学变化原来是同一个守恒量可以相互转化的不同形式——这个发现耗费了两个半世纪，从最早的热机一直到相对论。能量不是一种你能指给别人看的物质。它是一个深到宇宙似乎都在服从它的抽象：在任何封闭系统中，总量永不改变——它只改变形状。",
    },
  },
  {
    num: "02", id: "physics",
    title: { en: "The Physics of Energy", zh: "能量的物理" },
    sub: { en: "Work, force, fields, radiation — and E = mc²", zh: "功、力、场、辐射——以及 E = mc²" },
    body: {
      en: "Energy is the capacity to do work, and work is force acting through distance. From that single definition everything follows: a moving mass carries kinetic energy ½mv²; a raised mass stores gravitational potential mgh; fields hold energy in the very space between charges. The deepest result is Einstein's: mass itself is frozen energy, E = mc². The c² is enormous, so a gram of matter holds the energy of a small bomb. Matter and energy are not two things that convert into each other — they are one thing seen from two angles.",
      zh: "能量是做功的能力，而功是力沿距离的作用。从这一个定义里，一切都被推导出来：运动的质量带着动能 ½mv²；被举起的质量储存引力势能 mgh；场则把能量藏在电荷之间的空间本身之中。最深刻的结果属于爱因斯坦：质量本身就是凝固的能量，E = mc²。c² 极其巨大，所以一克物质蕴含着一枚小型炸弹的能量。物质与能量并非相互转化的两样东西——它们是同一样东西，从两个角度被看见。",
    },
  },
  {
    num: "03", id: "thermo",
    title: { en: "Thermodynamics & Entropy", zh: "热力学与熵" },
    sub: { en: "Why energy is conserved but never free", zh: "为何能量守恒，却从不免费" },
    body: {
      en: "The first law says energy is conserved. The second law says it always degrades. Every transformation spills some energy into heat — disordered, low-grade, irrecoverable — and the measure of that disorder is entropy, which can only increase. This is the deepest asymmetry in physics: it is why time has a direction, why no engine is perfectly efficient, why you must keep eating, why stars burn out. Life, engines, brains and civilizations are all the same trick: islands of order that pay for themselves by exporting more disorder to their surroundings than they create inside.",
      zh: "第一定律说，能量守恒。第二定律说，它总在退化。每一次转化都会把一部分能量洒成热——无序、低品质、不可回收——而衡量这种无序的，是熵，它只能增加。这是物理学中最深的不对称：正因如此，时间才有方向，没有任何引擎能完美高效，你才必须不停进食，恒星才会燃尽。生命、引擎、大脑与文明，玩的都是同一个把戏：一座座有序的岛屿，靠向周遭输出比自身内部所造更多的无序，来为自己买单。",
    },
  },
  {
    num: "04", id: "stellar",
    title: { en: "Stellar & Cosmic Energy", zh: "恒星与宇宙能量" },
    sub: { en: "Gravity lights the furnaces that built the elements", zh: "引力点燃了铸造元素的熔炉" },
    body: {
      en: "A star is gravity's compromise with thermodynamics. Crush enough hydrogen together and gravity raises the core until nuclei fuse, converting a sliver of their mass into light by E = mc². That outward pressure halts the collapse — a balance that can last ten billion years. When the fuel runs out, gravity wins: the star swells, sheds its layers, and collapses into a white dwarf, neutron star, or black hole, sometimes detonating as a supernova that forges and scatters the heavy elements. Almost every atom heavier than helium in your body was cooked inside a dying star. The universe is, at every scale, an energy-transformation machine running downhill.",
      zh: "恒星，是引力与热力学的妥协。把足够多的氢挤压在一起，引力会把核心升温到原子核发生聚变，借由 E = mc² 把它们一小撮质量转化为光。那向外的压力止住了坍缩——这种平衡可以维持上百亿年。当燃料耗尽，引力获胜：恒星膨胀、抛掉外壳，坍缩为白矮星、中子星或黑洞，有时则以超新星的方式爆发，铸造并播撒出重元素。你身体里几乎每一个比氦更重的原子，都曾在一颗垂死恒星的内部被烹煮出来。宇宙，在每一个尺度上，都是一台沿着斜坡向下运行的能量转化机器。",
    },
  },
  {
    num: "05", id: "bio",
    title: { en: "Biological Energy", zh: "生命的能量" },
    sub: { en: "Life is organized energy flow that refuses to come to rest", zh: "生命，是拒绝静止下来的、有组织的能量流动" },
    body: {
      en: "Life is what happens when a chemical system learns to capture an energy gradient and use it to hold itself together against the second law. Photosynthesis traps sunlight into the bonds of sugar; respiration burns that sugar to charge a universal molecular battery, ATP, which powers every motion, thought and repair. Each step up the food chain wastes about ninety percent of the energy as heat — which is why pyramids of life are so steep. A human brain is the most energy-dense object you will meet: two percent of body mass, twenty percent of the fuel. Life does not violate thermodynamics; it is thermodynamics, running uphill on a borrowed flow.",
      zh: "生命，是当一个化学系统学会捕获能量梯度、并用它对抗第二定律以维系自身时，所发生的事。光合作用把阳光困进糖的化学键中；呼吸作用燃烧那些糖，为一种通用的分子电池——ATP——充电，而它驱动着每一次运动、思考与修复。食物链每上升一级，约百分之九十的能量便作为热被浪费掉——这正是生命金字塔如此陡峭的原因。人脑，是你会遇到的能量密度最高的物体：占体重的百分之二，却消耗百分之二十的燃料。生命并不违反热力学；它就是热力学，借着一道借来的能流，逆流而上。",
    },
  },
  {
    num: "06", id: "civilization",
    title: { en: "Energy & Civilization", zh: "能量与文明" },
    sub: { en: "Every civilization is what its energy lets it be", zh: "每一个文明，都是它的能量允许它成为的样子" },
    body: {
      en: "Human history can be read as a sequence of energy revolutions. Fire and farmland; then muscle, water and wind; then the buried sunlight of coal that powered steam, oil that powered flight, the grid that powered everything at once. Each transition multiplied the energy a single person could command, and with it their reach: population, cities, armies, information, complexity. A medieval peasant lived on a few hundred watts of food and firewood; a modern citizen commands ten thousand. The control of energy has always set the ceiling on technological power, economic scale, and military force — and the next ceiling is being poured in concrete around data centers.",
      zh: "人类历史可以被读作一连串能量革命。先是火与农田；然后是肌肉、水力与风力；再然后是被埋藏的阳光——煤驱动了蒸汽，石油驱动了飞行，电网则同时驱动了一切。每一次转型，都成倍放大了一个人所能调遣的能量，也放大了他的触及范围：人口、城市、军队、信息、复杂度。一个中世纪农民靠几百瓦的食物与柴火过活；一个现代公民则调遣着上万瓦。能量的掌控，始终为技术力量、经济规模与军事实力设定了上限——而下一道上限，正围绕着数据中心被浇筑成混凝土。",
    },
  },
  {
    num: "07", id: "compute",
    title: { en: "Electricity, Computation & AI", zh: "电、计算与人工智能" },
    sub: { en: "Thinking has a thermodynamic price", zh: "思考，有它的热力学价格" },
    body: {
      en: "Information is physical. Landauer proved it: erasing a single bit must release at least kT·ln2 of heat into the world — a tiny number, but a hard floor no engineering can cross. Computation is therefore a form of controlled energy dissipation, and every logic gate is a little engine. We are now spending a measurable fraction of civilization's electricity to run minds made of silicon; training a frontier model can consume the lifetime energy of dozens of cars. As intelligence becomes an industrial process, the binding constraint shifts from algorithms to power, cooling, and grid — and the question sharpens: is intelligence itself just a very efficient way of spending energy to reduce uncertainty?",
      zh: "信息是物理的。兰道尔证明了这一点：擦除一个比特，至少要向世界释放 kT·ln2 的热量——数字微小，却是任何工程都无法逾越的硬地板。因此，计算是一种受控的能量耗散，而每一个逻辑门，都是一台小小的引擎。如今，我们正花费文明用电中一个可被测量的比例，去运行由硅构成的心智；训练一个前沿模型，可以消耗掉数十辆汽车一生的能量。当智能成为一种工业过程，约束便从算法转移到电力、散热与电网——而问题也愈发尖锐：智能本身，是否不过是一种花费能量来减少不确定性的、极其高效的方式？",
    },
  },
  {
    num: "08", id: "quantum",
    title: { en: "Quantum Energy & the Vacuum", zh: "量子能量与真空" },
    sub: { en: "Empty space is not empty, and rest is not still", zh: "空无并不空，静止亦不静" },
    body: {
      en: "Quantum mechanics forbids perfect rest. Even at absolute zero, fields jitter with irreducible zero-point energy; even perfect vacuum boils with virtual particles that flicker into being and vanish within the uncertainty principle's grace period. These are not metaphors — they bend the spectra of atoms, push uncharged plates together in the measurable Casimir effect, and may be what we mis-name 'dark energy', the faint pressure that is accelerating the expansion of the cosmos. The lowest-energy state of the universe is not nothing. It is a seething ground floor of fields, and everything we call a particle is a ripple on top of it.",
      zh: "量子力学禁止完美的静止。即便在绝对零度，场依然以不可消除的零点能颤动；即便是完美的真空，也沸腾着虚粒子——它们在不确定性原理宽限的时间内闪现而又消失。这些都不是比喻——它们弯折着原子的光谱，在可被测量的卡西米尔效应中把不带电的金属板推到一起，并可能正是我们误称为「暗能量」的东西，那股正在加速宇宙膨胀的微弱压力。宇宙的最低能量态，并不是「无」。它是一片沸腾的场之底层，而我们称之为粒子的一切，都不过是它之上的一道涟漪。",
    },
  },
  {
    num: "09", id: "future",
    title: { en: "The Future of Energy", zh: "能量的未来" },
    sub: { en: "From planetary grids to stellar-scale engineering", zh: "从行星电网，到恒星尺度的工程" },
    body: {
      en: "Project the curve of energy mastery forward and the milestones grow audacious. Fusion would put a star in a bottle, trading scarcity for seawater. Antimatter and quantum batteries push energy density toward its physical limit. A Dyson swarm would harvest a meaningful fraction of the Sun's entire output; a Kardashev Type II civilization would treat a star as a power plant, a Type III a galaxy. None of this is physically forbidden — the obstacles are engineering, economics, and time. The deep pattern of history suggests that what a civilization can become is set, more than by anything else, by how much energy it can capture, store, move, and aim.",
      zh: "把能量掌控的曲线向前延伸，里程碑便愈发大胆。聚变会把一颗恒星装进瓶子，用海水换走稀缺。反物质与量子电池，把能量密度推向其物理极限。一团戴森云，将收割太阳全部输出中一个有意义的比例；一个卡尔达肖夫 II 型文明，会把一颗恒星当作发电厂，III 型则把一整座星系当作发电厂。这一切都不为物理所禁止——障碍在于工程、经济与时间。历史深处的模式暗示：一个文明能够成为什么，比起任何别的因素，更取决于它能捕获、储存、运送并瞄准多少能量。",
    },
  },
  {
    num: "10", id: "consciousness",
    title: { en: "Energy, Information & Consciousness", zh: "能量、信息与意识" },
    sub: { en: "Mind may be a particular shape of energy flow", zh: "心智，也许是能量流动的某种特定形状" },
    body: {
      en: "Follow the thread to its end and a strange unity appears. Brains, ecosystems, economies, AI systems and stars are all dissipative structures — patterns that exist only because energy flows through them, and that grow more intricate the harder it flows. Consciousness arrives, as far as we can tell, only in systems that integrate enormous amounts of information at high metabolic cost. Whether awareness is a fundamental feature of certain energy organizations or a useful illusion they generate, the correlation is hard to ignore: every mind we know of is a furnace. To think is to spend energy to hold a model of the world against the tide of entropy — and perhaps that is what it has always been.",
      zh: "把这条线索追到尽头，一种奇异的统一便浮现出来。大脑、生态系统、经济体、人工智能与恒星，全都是耗散结构——它们之所以存在，仅仅因为能量正穿流而过；能量流得越急，它们便长得越精巧。就我们所知，意识只出现在那些以高昂代谢代价整合海量信息的系统之中。无论觉知是某些能量组织方式的根本特征，还是它们所生成的一个有用的幻觉，这种相关性都难以忽视：我们所知的每一个心智，都是一座熔炉。思考，就是花费能量，去逆着熵的潮水，维系一个关于世界的模型——而这，或许从来就是它的本质。",
    },
  },
];

/* ============================================================
   SECTION 1 — UNDERSTANDING-OF-ENERGY LADDER
   ============================================================ */
export type Epoch = { key: string; era: Bi; name: Bi; gain: Bi; accent: string };
export const EPOCHS: Epoch[] = [
  { key: "fire", era: { en: "~1 Myr ago", zh: "约100万年前" }, name: { en: "Fire", zh: "火" }, gain: { en: "The first energy a creature controlled rather than fled — chemical energy released on demand.", zh: "第一种被生物所掌控、而非逃避的能量——可按需释放的化学能。" }, accent: "#f97316" },
  { key: "work", era: { en: "Antiquity", zh: "上古" }, name: { en: "Work & machines", zh: "功与机械" }, gain: { en: "Lever, water-wheel, sail — multiplying muscle by capturing motion from the world.", zh: "杠杆、水轮、风帆——通过从世界中捕获运动，把肌肉的力量加以倍增。" }, accent: "#ff9e2c" },
  { key: "heat", era: { en: "1700s", zh: "1700年代" }, name: { en: "The heat engine", zh: "热机" }, gain: { en: "Newcomen and Watt turn heat into motion — and accidentally launch the industrial age.", zh: "纽科门与瓦特把热转化为运动——并在无意间，开启了工业时代。" }, accent: "#ffb74d" },
  { key: "cons", era: { en: "1840s", zh: "1840年代" }, name: { en: "Conservation of energy", zh: "能量守恒" }, gain: { en: "Mayer, Joule, Helmholtz: heat, work and chemistry are one quantity that is never lost.", zh: "迈尔、焦耳、亥姆霍兹：热、功与化学，是同一个永不消失的量。" }, accent: "#ffce82" },
  { key: "entropy", era: { en: "1850s–60s", zh: "1850–60年代" }, name: { en: "Entropy", zh: "熵" }, gain: { en: "Carnot and Clausius: energy is conserved, but its usefulness always decays. Time gains a direction.", zh: "卡诺与克劳修斯：能量守恒，但它的可用性总在衰减。时间，就此有了方向。" }, accent: "#5cf0e6" },
  { key: "em", era: { en: "1860s", zh: "1860年代" }, name: { en: "Electromagnetism", zh: "电磁学" }, gain: { en: "Faraday and Maxwell: electricity, magnetism and light are one field carrying energy through space.", zh: "法拉第与麦克斯韦：电、磁与光，是同一个携带能量穿越空间的场。" }, accent: "#2de2d6" },
  { key: "rel", era: { en: "1905", zh: "1905年" }, name: { en: "Mass–energy", zh: "质能等价" }, gain: { en: "Einstein: mass is a vast reservoir of frozen energy, E = mc². The Sun's secret is revealed.", zh: "爱因斯坦：质量是凝固能量的巨大水库，E = mc²。太阳的秘密，由此揭开。" }, accent: "#14b8c4" },
  { key: "quant", era: { en: "1900–1930s", zh: "1900–1930年代" }, name: { en: "Quanta", zh: "量子" }, gain: { en: "Planck, Einstein, Dirac: energy comes in indivisible packets, and the vacuum has a floor.", zh: "普朗克、爱因斯坦、狄拉克：能量以不可分割的小包出现，而真空也有一道底板。" }, accent: "#c861ff" },
  { key: "field", era: { en: "Now →", zh: "当下 →" }, name: { en: "Fields & vacuum", zh: "场与真空" }, gain: { en: "Quantum field theory: particles are excitations of energy fields filling all of space.", zh: "量子场论：粒子，是充满全部空间的能量场之激发。" }, accent: "#e8bcff" },
];

/* ============================================================
   SECTION 2 — FORMS OF ENERGY  +  E=mc² REFERENCES
   ============================================================ */
export type EForm = { sym: string; name: Bi; formula: string; gloss: Bi; accent: string };
export const ENERGY_FORMS: EForm[] = [
  { sym: "Eₖ", name: { en: "Kinetic", zh: "动能" }, formula: "½mv²", gloss: { en: "Energy of motion — a thrown stone, a flowing river, a molecule's heat.", zh: "运动的能量——一块掷出的石头、一条流动的河、一个分子的热。" }, accent: "#ff9e2c" },
  { sym: "Eₚ", name: { en: "Potential", zh: "势能" }, formula: "mgh", gloss: { en: "Energy of position in a field — water behind a dam, a stretched spring.", zh: "在场中所处位置的能量——坝后的水、被拉伸的弹簧。" }, accent: "#ffb74d" },
  { sym: "Q", name: { en: "Thermal", zh: "热能" }, formula: "≈ NkT", gloss: { en: "The disordered kinetic energy of countless particles jostling at random.", zh: "无数粒子随机碰撞所携带的、无序的动能。" }, accent: "#f97316" },
  { sym: "Eᵧ", name: { en: "Radiant", zh: "辐射能" }, formula: "hf", gloss: { en: "Energy carried by light and all electromagnetic waves, in quantized packets.", zh: "由光与一切电磁波携带的能量，以量子化的小包形式存在。" }, accent: "#ffce82" },
  { sym: "Eₑ", name: { en: "Electrical", zh: "电能" }, formula: "qV", gloss: { en: "Energy stored in the arrangement of charges and the fields between them.", zh: "储存于电荷排布与其间场中的能量。" }, accent: "#2de2d6" },
  { sym: "E꜀", name: { en: "Chemical", zh: "化学能" }, formula: "ΔH", gloss: { en: "Energy locked in molecular bonds — food, fuel, every battery.", zh: "锁在分子键中的能量——食物、燃料，与每一块电池。" }, accent: "#5cf0e6" },
  { sym: "Eₙ", name: { en: "Nuclear", zh: "核能" }, formula: "Δm·c²", gloss: { en: "Energy from the binding of the nucleus — fission, fusion, the stars.", zh: "来自原子核结合的能量——裂变、聚变，与群星。" }, accent: "#c861ff" },
  { sym: "E₀", name: { en: "Rest mass", zh: "静止质量" }, formula: "mc²", gloss: { en: "The energy frozen in mass itself — the deepest and densest reservoir of all.", zh: "凝固在质量本身之中的能量——一切之中最深、最稠密的水库。" }, accent: "#e8bcff" },
];

// E=mc² interactive: preset masses (kg) the user can convert to energy
export type MassPreset = { label: Bi; kg: number };
export const MASS_PRESETS: MassPreset[] = [
  { label: { en: "a grain of sand", zh: "一粒沙" }, kg: 1e-8 },
  { label: { en: "a drop of water", zh: "一滴水" }, kg: 5e-5 },
  { label: { en: "a paperclip (1 g)", zh: "一枚回形针（1 克）" }, kg: 1e-3 },
  { label: { en: "an apple (150 g)", zh: "一个苹果（150 克）" }, kg: 0.15 },
  { label: { en: "a human (70 kg)", zh: "一个人（70 千克）" }, kg: 70 },
];

// reference energies (joules) for the E=mc² comparator
export type EnergyRef = { label: Bi; joules: number };
export const ENERGY_REFS: EnergyRef[] = [
  { label: { en: "a household, one year", zh: "一户家庭一年用电" }, joules: 4e10 },
  { label: { en: "a tonne of TNT", zh: "一吨 TNT" }, joules: 4.2e9 },
  { label: { en: "the Hiroshima bomb", zh: "广岛原子弹" }, joules: 6.3e13 },
  { label: { en: "a lightning bolt", zh: "一道闪电" }, joules: 1e9 },
  { label: { en: "the Sun, one microsecond", zh: "太阳一微秒的辐射" }, joules: 3.8e20 },
];

/* ============================================================
   SECTION 3 — THERMODYNAMICS
   ============================================================ */
export type Law = { n: string; law: Bi; gloss: Bi };
export const THERMO_LAWS: Law[] = [
  { n: "0", law: { en: "Thermal equilibrium is transitive", zh: "热平衡具有传递性" }, gloss: { en: "If two systems each agree with a third on temperature, they agree with each other. This is what lets 'temperature' mean anything.", zh: "若两个系统各自都与第三者温度相同，它们彼此也温度相同。正是它，让「温度」得以成立。" } },
  { n: "1", law: { en: "Energy is conserved", zh: "能量守恒" }, gloss: { en: "You cannot create or destroy energy, only move it and change its form. There is no free lunch.", zh: "你无法创造或毁灭能量，只能搬运它、改变它的形态。天下没有免费的午餐。" } },
  { n: "2", law: { en: "Entropy never decreases", zh: "熵永不减少" }, gloss: { en: "Every real process increases the total disorder of the universe. You cannot even break even.", zh: "每一个真实过程，都增加宇宙的总无序。你甚至连本都回不了。" } },
  { n: "3", law: { en: "Absolute zero is unreachable", zh: "绝对零度不可抵达" }, gloss: { en: "You can approach perfect order infinitely closely, but never arrive. There is no quitting the game.", zh: "你可以无限逼近完美的有序，却永远无法抵达。这场游戏，退不出去。" } },
];

export type EntropyDomain = { name: Bi; line: Bi; accent: string };
export const ENTROPY_DOMAINS: EntropyDomain[] = [
  { name: { en: "Engines", zh: "引擎" }, line: { en: "No heat engine can be perfectly efficient — Carnot's limit is set by the temperatures it works between, not its cleverness.", zh: "没有热机能够完美高效——卡诺极限由它工作时的温差决定，而非它的精巧。" }, accent: "#ff9e2c" },
  { name: { en: "Life", zh: "生命" }, line: { en: "An organism is a local decrease in entropy, paid for by dumping more disorder — as heat and waste — into its surroundings.", zh: "生命体是熵的局部下降，其代价是把更多无序——以热与废物的形式——倾倒进周遭。" }, accent: "#5cf0e6" },
  { name: { en: "Stars", zh: "恒星" }, line: { en: "A star is a slow entropy machine: it converts the low entropy of concentrated mass into a flood of high-entropy photons.", zh: "恒星是一台缓慢的熵机器：它把集中质量的低熵，转化为一片高熵光子的洪流。" }, accent: "#c861ff" },
  { name: { en: "Computation", zh: "计算" }, line: { en: "Erasing information is physically irreversible — Landauer's principle ties every forgotten bit to a minimum of dissipated heat.", zh: "擦除信息在物理上不可逆——兰道尔原理把每一个被遗忘的比特，绑定到一份最小的耗散热上。" }, accent: "#2de2d6" },
  { name: { en: "Civilization", zh: "文明" }, line: { en: "A city is an order-concentrating structure that survives only by drawing a constant river of energy through itself.", zh: "城市是一座聚集秩序的结构，唯有靠不断引一条能量之河穿过自身，才能存活。" }, accent: "#ffce82" },
];

/* ============================================================
   SECTION 4 — STELLAR OBJECTS & FUSION
   ============================================================ */
export type Stellar = { name: Bi; output: Bi; gloss: Bi; accent: string };
export const STELLAR_OBJECTS: Stellar[] = [
  { name: { en: "Main-sequence star", zh: "主序星" }, output: { en: "10²⁶ W", zh: "10²⁶ 瓦" }, gloss: { en: "Hydrogen fuses to helium in the core; radiation pressure balances gravity for billions of years.", zh: "氢在核心聚变为氦；辐射压与引力平衡，可达数十亿年。" }, accent: "#ff9e2c" },
  { name: { en: "Red giant", zh: "红巨星" }, output: { en: "10²⁷–10²⁸ W", zh: "10²⁷–10²⁸ 瓦" }, gloss: { en: "Core hydrogen spent, the star swells and burns heavier elements in shells around a contracting core.", zh: "核心氢耗尽，恒星膨胀，在收缩核心外的壳层中燃烧更重的元素。" }, accent: "#f97316" },
  { name: { en: "Supernova", zh: "超新星" }, output: { en: "10⁴⁴ J burst", zh: "10⁴⁴ 焦耳爆发" }, gloss: { en: "A massive core collapses in seconds, outshining a galaxy and forging elements heavier than iron.", zh: "大质量核心在数秒内坍缩，亮过整座星系，并铸造出比铁更重的元素。" }, accent: "#ffce82" },
  { name: { en: "Neutron star", zh: "中子星" }, output: { en: "10⁸ T fields", zh: "10⁸ 特斯拉磁场" }, gloss: { en: "A city-sized stellar corpse so dense a teaspoon weighs a billion tonnes; a spinning energy beacon.", zh: "一具城市大小的恒星残骸，密到一茶匙重十亿吨；一座旋转的能量灯塔。" }, accent: "#2de2d6" },
  { name: { en: "Black hole", zh: "黑洞" }, output: { en: "up to 40% mc²", zh: "至高 40% mc²" }, gloss: { en: "Gravity wins absolutely; matter spiraling in releases more energy per kilogram than fusion.", zh: "引力完全获胜；旋入其中的物质，每千克释放的能量超过聚变。" }, accent: "#c861ff" },
  { name: { en: "Quasar", zh: "类星体" }, output: { en: "10⁴⁰ W", zh: "10⁴⁰ 瓦" }, gloss: { en: "A supermassive black hole feeding on a galaxy's gas — the brightest sustained engines in the cosmos.", zh: "一个吞噬星系气体的超大质量黑洞——宇宙中最明亮的持续引擎。" }, accent: "#e8bcff" },
];

// proton–proton chain steps (the Sun's reaction)
export type FusionStep = { step: Bi; detail: Bi };
export const FUSION_STEPS: FusionStep[] = [
  { step: { en: "p + p → ²H", zh: "p + p → ²H" }, detail: { en: "Two protons fuse; one becomes a neutron, emitting a positron and a neutrino.", zh: "两个质子聚变，其一变为中子，放出一个正电子与一个中微子。" } },
  { step: { en: "²H + p → ³He", zh: "²H + p → ³He" }, detail: { en: "Deuterium captures a proton, releasing a gamma ray of pure energy.", zh: "氘俘获一个质子，放出一束纯能量的伽马射线。" } },
  { step: { en: "³He + ³He → ⁴He + 2p", zh: "³He + ³He → ⁴He + 2p" }, detail: { en: "Two helium-3 merge into stable helium-4; ~0.7% of the mass became light.", zh: "两个氦-3 合并为稳定的氦-4；约 0.7% 的质量化为了光。" } },
];

/* ============================================================
   SECTION 5 — BIOLOGICAL ENERGY FLOW
   ============================================================ */
// the universal energy pipeline of life
export type BioStep = { stage: Bi; carrier: Bi; note: Bi; accent: string };
export const BIO_PIPELINE: BioStep[] = [
  { stage: { en: "Sunlight", zh: "阳光" }, carrier: { en: "photons", zh: "光子" }, note: { en: "~1360 W/m² arrives at Earth; plants use a sliver of it.", zh: "约 1360 瓦/平方米抵达地球；植物只用其中一小片。" }, accent: "#ffce82" },
  { stage: { en: "Photosynthesis", zh: "光合作用" }, carrier: { en: "glucose", zh: "葡萄糖" }, note: { en: "Light energy is trapped in the C–C bonds of sugar. Efficiency ~1–6%.", zh: "光能被困进糖的碳碳键中。效率约 1–6%。" }, accent: "#5cf0e6" },
  { stage: { en: "Respiration", zh: "呼吸作用" }, carrier: { en: "ATP", zh: "ATP" }, note: { en: "Sugar is burned to charge ATP — life's universal rechargeable battery.", zh: "糖被燃烧，为 ATP 充电——生命通用的可充电电池。" }, accent: "#2de2d6" },
  { stage: { en: "Work", zh: "做功" }, carrier: { en: "motion · thought", zh: "运动·思考" }, note: { en: "ATP powers muscle, transport, synthesis, and the firing of every neuron.", zh: "ATP 驱动肌肉、运输、合成，与每一次神经元的放电。" }, accent: "#ff9e2c" },
  { stage: { en: "Heat", zh: "热" }, carrier: { en: "entropy", zh: "熵" }, note: { en: "~90% is ultimately lost as heat at every step — the tax of the second law.", zh: "每一步最终约 90% 都作为热而散失——第二定律的赋税。" }, accent: "#f97316" },
];

// power draw of living & built systems (watts) — log comparison
export type PowerEntity = { name: Bi; watts: number; gloss: Bi };
export const POWER_ENTITIES: PowerEntity[] = [
  { name: { en: "A bacterium", zh: "一个细菌" }, watts: 1e-12, gloss: { en: "Metabolism at the single-cell scale.", zh: "单细胞尺度的代谢。" } },
  { name: { en: "The human brain", zh: "人脑" }, watts: 20, gloss: { en: "2% of body mass, 20% of the fuel — the body's densest consumer.", zh: "占体重 2%，耗能 20%——身体里密度最高的消耗者。" } },
  { name: { en: "A resting human", zh: "静息的人" }, watts: 100, gloss: { en: "~2000 kcal/day ≈ 100 joules every second.", zh: "约 2000 千卡/天 ≈ 每秒 100 焦耳。" } },
  { name: { en: "A blue whale", zh: "一头蓝鲸" }, watts: 5e4, gloss: { en: "The largest metabolism that ever lived.", zh: "有史以来最大的代谢。" } },
  { name: { en: "A modern human (total)", zh: "现代人（总计）" }, watts: 1e4, gloss: { en: "Food plus all the energy society spends per person.", zh: "食物，加上社会为每人花费的全部能量。" } },
  { name: { en: "A large data center", zh: "一座大型数据中心" }, watts: 1e8, gloss: { en: "A single AI campus can rival a small city.", zh: "单个 AI 园区，便可匹敌一座小城。" } },
];

/* ============================================================
   SECTION 6 — CIVILIZATION ENERGY TRANSITIONS
   ============================================================ */
export type EnergyEra = { year: Bi; title: Bi; note: Bi; source: "bio" | "wind" | "fossil" | "electric" | "nuclear" | "info" };
export const ENERGY_TIMELINE: EnergyEra[] = [
  { year: { en: "~1 Mya", zh: "约百万年前" }, title: { en: "Fire", zh: "火" }, note: { en: "Cooking unlocks the calories that grew the human brain. The first external energy.", zh: "烹饪解锁了滋养人脑的卡路里。第一种体外能量。" }, source: "bio" },
  { year: { en: "~10,000 BCE", zh: "约公元前1万年" }, title: { en: "Agriculture", zh: "农业" }, note: { en: "Farmland concentrates the Sun's energy as food, feeding cities and specialists.", zh: "农田把太阳的能量浓缩为食物，喂养城市与专职者。" }, source: "bio" },
  { year: { en: "~3000 BCE", zh: "约公元前3000年" }, title: { en: "Draft animals & sail", zh: "畜力与风帆" }, note: { en: "Ox, horse and wind multiply human muscle and carry trade across seas.", zh: "牛、马与风，把人的肌肉加以倍增，并载着贸易跨越海洋。" }, source: "wind" },
  { year: { en: "1000s", zh: "公元1000年代" }, title: { en: "Water & wind mills", zh: "水力与风力磨坊" }, note: { en: "The first machines to tap continuous natural flows of energy.", zh: "第一批汲取自然中连续能流的机器。" }, source: "wind" },
  { year: { en: "1712", zh: "1712年" }, title: { en: "Coal & steam", zh: "煤与蒸汽" }, note: { en: "Buried sunlight, dug up and burned. Energy is unchained from sun, wind and place.", zh: "被埋藏的阳光，被掘出并燃烧。能量，自此从太阳、风与地点中解放。" }, source: "fossil" },
  { year: { en: "1859", zh: "1859年" }, title: { en: "Oil", zh: "石油" }, note: { en: "Dense, liquid, portable fuel powers engines, flight, and the chemical age.", zh: "高密度、液态、可携带的燃料，驱动了引擎、飞行与化学时代。" }, source: "fossil" },
  { year: { en: "1882", zh: "1882年" }, title: { en: "The electric grid", zh: "电网" }, note: { en: "Energy becomes a utility — generated centrally, delivered instantly, used anywhere.", zh: "能量成为公共事业——集中发电，瞬时输送，随处可用。" }, source: "electric" },
  { year: { en: "1954", zh: "1954年" }, title: { en: "Nuclear power", zh: "核电" }, note: { en: "E = mc² industrialized: a fingernail of uranium holds the energy of a tonne of coal.", zh: "E = mc² 被工业化：一片指甲大的铀，蕴含一吨煤的能量。" }, source: "nuclear" },
  { year: { en: "1970s →", zh: "1970年代 →" }, title: { en: "Renewables", zh: "可再生能源" }, note: { en: "Solar and wind return to the natural flows — now harvested with semiconductors.", zh: "太阳能与风能回归自然能流——如今以半导体收割。" }, source: "electric" },
  { year: { en: "2010s →", zh: "2010年代 →" }, title: { en: "Compute & AI", zh: "计算与人工智能" }, note: { en: "A new load on the grid: civilization begins spending power to manufacture cognition.", zh: "电网上的一种新负载：文明开始花费电力，去制造认知。" }, source: "info" },
];

export const SOURCE_LABEL: Record<EnergyEra["source"], Bi> = {
  bio: { en: "Biological", zh: "生物能" },
  wind: { en: "Flow (wind/water)", zh: "流体（风/水）" },
  fossil: { en: "Fossil", zh: "化石" },
  electric: { en: "Electric", zh: "电力" },
  nuclear: { en: "Nuclear", zh: "核能" },
  info: { en: "Information", zh: "信息" },
};

// power commanded per person, by era (watts, total primary energy / capita)
export type PerCapita = { era: Bi; watts: number };
export const PER_CAPITA: PerCapita[] = [
  { era: { en: "Forager", zh: "采集者" }, watts: 300 },
  { era: { en: "Farmer", zh: "农耕者" }, watts: 1200 },
  { era: { en: "Pre-industrial", zh: "前工业" }, watts: 2300 },
  { era: { en: "Industrial", zh: "工业" }, watts: 7700 },
  { era: { en: "Modern (avg)", zh: "现代（均值）" }, watts: 6000 },
  { era: { en: "Modern (high)", zh: "现代（高）" }, watts: 11000 },
];

/* ============================================================
   SECTION 7 — COMPUTATION & ENERGY
   ============================================================ */
export type ComputeFact = { metric: Bi; value: Bi; gloss: Bi; accent: string };
export const COMPUTE_FACTS: ComputeFact[] = [
  { metric: { en: "Landauer limit", zh: "兰道尔极限" }, value: { en: "kT·ln2 ≈ 3×10⁻²¹ J", zh: "kT·ln2 ≈ 3×10⁻²¹ 焦" }, gloss: { en: "The absolute minimum heat released to erase one bit at room temperature.", zh: "在室温下擦除一个比特，所释放的绝对最小热量。" }, accent: "#2de2d6" },
  { metric: { en: "Real chips today", zh: "当今真实芯片" }, value: { en: "~10⁴–10⁶ × the limit", zh: "约为极限的 10⁴–10⁶ 倍" }, gloss: { en: "We waste thousands of times the theoretical minimum — vast headroom remains.", zh: "我们浪费着理论最小值的数千倍——巨大的余量仍然存在。" }, accent: "#5cf0e6" },
  { metric: { en: "The human brain", zh: "人脑" }, value: { en: "~20 W", zh: "约 20 瓦" }, gloss: { en: "Runs general intelligence on the power of a dim lightbulb.", zh: "以一只昏黄灯泡的功率，运行着通用智能。" }, accent: "#ff9e2c" },
  { metric: { en: "Training a frontier model", zh: "训练一个前沿模型" }, value: { en: "10⁶–10⁷ kWh", zh: "10⁶–10⁷ 千瓦时" }, gloss: { en: "Comparable to the lifetime energy of dozens of cars — spent in weeks.", zh: "可比数十辆汽车一生的能量——在数周内花掉。" }, accent: "#ffce82" },
  { metric: { en: "Data centers, global", zh: "全球数据中心" }, value: { en: "~1–2% of electricity", zh: "约占用电的 1–2%" }, gloss: { en: "And rising fast as cognition becomes an industrial product.", zh: "并随着认知成为工业产品而迅速攀升。" }, accent: "#c861ff" },
];

/* ============================================================
   SECTION 8 — QUANTUM / VACUUM CONCEPTS
   ============================================================ */
export type QConcept = { name: Bi; gloss: Bi; accent: string };
export const QUANTUM_CONCEPTS: QConcept[] = [
  { name: { en: "Zero-point energy", zh: "零点能" }, gloss: { en: "Even at absolute zero, a quantum field cannot sit still; it retains an irreducible minimum of energy.", zh: "即便在绝对零度，量子场也无法静止；它保留着一份不可消除的最小能量。" }, accent: "#c861ff" },
  { name: { en: "Vacuum fluctuations", zh: "真空涨落" }, gloss: { en: "Particle–antiparticle pairs continuously flicker into existence and annihilate within the uncertainty window.", zh: "粒子—反粒子对在不确定性的时间窗内，持续地闪现而又湮灭。" }, accent: "#d98cff" },
  { name: { en: "The Casimir effect", zh: "卡西米尔效应" }, gloss: { en: "Two uncharged plates are pushed together by the vacuum — a measured force from 'nothing'.", zh: "两块不带电的金属板被真空推到一起——一种从「无」中测得的力。" }, accent: "#e8bcff" },
  { name: { en: "Dark energy", zh: "暗能量" }, gloss: { en: "A faint, uniform pressure — possibly vacuum energy — accelerating the expansion of the cosmos.", zh: "一股微弱而均匀的压力——可能正是真空能——正加速着宇宙的膨胀。" }, accent: "#9bf7f0" },
  { name: { en: "Fields, not things", zh: "场，而非物" }, gloss: { en: "What we call a particle is a localized excitation of an energy field that fills all of space.", zh: "我们称为粒子的，是充满全部空间的能量场之一处局域激发。" }, accent: "#2de2d6" },
];

/* ============================================================
   SECTION 9 — KARDASHEV + FUTURE SYSTEMS
   ============================================================ */
export type Kardashev = { type: string; label: Bi; power: Bi; gloss: Bi; accent: string };
export const KARDASHEV: Kardashev[] = [
  { type: "0.7", label: { en: "Where we are", zh: "我们所在" }, power: { en: "~2×10¹³ W", zh: "约 2×10¹³ 瓦" }, gloss: { en: "Humanity today commands a fraction of its planet's available energy.", zh: "今日人类，调遣着其行星可用能量中的一个零头。" }, accent: "#ff9e2c" },
  { type: "I", label: { en: "Planetary", zh: "行星级" }, power: { en: "~10¹⁷ W", zh: "约 10¹⁷ 瓦" }, gloss: { en: "A civilization harnessing all the energy reaching its home planet.", zh: "一个驾驭其母星所接收全部能量的文明。" }, accent: "#ffce82" },
  { type: "II", label: { en: "Stellar", zh: "恒星级" }, power: { en: "~10²⁶ W", zh: "约 10²⁶ 瓦" }, gloss: { en: "Capturing the entire output of its star — a Dyson swarm around the Sun.", zh: "捕获其恒星的全部输出——环绕太阳的戴森云。" }, accent: "#2de2d6" },
  { type: "III", label: { en: "Galactic", zh: "星系级" }, power: { en: "~10³⁷ W", zh: "约 10³⁷ 瓦" }, gloss: { en: "Energy on the scale of a hundred billion stars. Pure speculation — but not forbidden.", zh: "千亿恒星尺度的能量。纯属推想——但不为禁止。" }, accent: "#c861ff" },
];

export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Fusion power", zh: "聚变能" }, horizon: { en: "a star in a bottle", zh: "瓶中之星" }, desc: { en: "Fusing hydrogen on Earth would trade fuel scarcity for seawater and waste-free heat.", zh: "在地球上聚变氢，将用海水与无废物的热，换走燃料的稀缺。" }, accent: "#ff9e2c" },
  { name: { en: "Space-based solar", zh: "天基太阳能" }, horizon: { en: "orbital", zh: "在轨" }, desc: { en: "Collect sunlight in orbit — never clouded, never night — and beam it down as microwaves.", zh: "在轨道上收集阳光——无云、无夜——再以微波束送回地面。" }, accent: "#ffce82" },
  { name: { en: "Antimatter", zh: "反物质" }, horizon: { en: "limit density", zh: "极限密度" }, desc: { en: "Total mass-to-energy conversion — the densest fuel physics permits, if we could ever store it.", zh: "质量到能量的完全转化——物理所允许的最高密度燃料，只要我们能储存它。" }, accent: "#c861ff" },
  { name: { en: "Quantum batteries", zh: "量子电池" }, horizon: { en: "instant charge", zh: "瞬时充电" }, desc: { en: "Exploiting entanglement so that charging speeds up the more cells you add.", zh: "利用纠缠，使电芯越多、充电反而越快。" }, accent: "#d98cff" },
  { name: { en: "Dyson swarm", zh: "戴森云" }, horizon: { en: "stellar-scale", zh: "恒星尺度" }, desc: { en: "A cloud of collectors around a star, harvesting a meaningful slice of its full output.", zh: "环绕恒星的一团收集器，收割其全部输出中一个有意义的切片。" }, accent: "#2de2d6" },
  { name: { en: "Programmable grids", zh: "可编程电网" }, horizon: { en: "planetary", zh: "行星级" }, desc: { en: "A global, software-defined network that routes energy like the internet routes packets.", zh: "一张全球性、由软件定义的网络，像互联网路由数据包那样路由能量。" }, accent: "#5cf0e6" },
];

/* ============================================================
   SECTION 10 — ENERGY & MIND: BIG QUESTIONS + COMPARISON
   ============================================================ */
export type BigQ = { q: Bi; lens: Bi };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Is intelligence just efficient energy spending?", zh: "智能，是否只是高效的能量花费？" }, lens: { en: "Free-energy principle: minds minimize surprise at metabolic cost.", zh: "自由能原理：心智以代谢为代价，最小化意外。" } },
  { q: { en: "Why does consciousness cost so much fuel?", zh: "意识，为何如此耗费燃料？" }, lens: { en: "Awareness correlates with high information integration — and high power draw.", zh: "觉知与高度的信息整合相关——也与高功耗相关。" } },
  { q: { en: "Are living things just dissipative structures?", zh: "生命，是否只是耗散结构？" }, lens: { en: "Order that exists only because energy is flowing through it.", zh: "唯有当能量正穿流而过时才存在的秩序。" } },
  { q: { en: "Does the universe compute as it evolves?", zh: "宇宙在演化时，是否在计算？" }, lens: { en: "Wheeler's 'it from bit'; physics as information processing.", zh: "惠勒的「万物源于比特」；作为信息处理的物理学。" } },
  { q: { en: "Could mind be substrate-independent?", zh: "心智，能否独立于其载体？" }, lens: { en: "If it's a pattern of energy flow, the medium may not matter.", zh: "若它是能量流动的一种模式，载体或许无关紧要。" } },
  { q: { en: "Will civilization's mind be measured in watts?", zh: "文明的心智，是否将以瓦特度量？" }, lens: { en: "Collective cognition may scale with energy, not population.", zh: "集体认知，或许随能量而非人口扩展。" } },
];

// energy throughput of "minds" across scales (watts) — the closing comparison
export type MindEntity = { name: Bi; watts: number; gloss: Bi; accent: string };
export const MIND_ENTITIES: MindEntity[] = [
  { name: { en: "A neuron", zh: "一个神经元" }, watts: 1e-9, gloss: { en: "The base unit — a tiny electrochemical pump.", zh: "基本单元——一个微小的电化学泵。" }, accent: "#5cf0e6" },
  { name: { en: "The human brain", zh: "人脑" }, watts: 20, gloss: { en: "86 billion neurons on 20 watts.", zh: "860 亿神经元，只需 20 瓦。" }, accent: "#ff9e2c" },
  { name: { en: "A frontier AI cluster", zh: "前沿 AI 集群" }, watts: 3e7, gloss: { en: "Millions of times the brain's power, for now narrower minds.", zh: "数百万倍于大脑的功率，所运行的心智暂时更狭窄。" }, accent: "#2de2d6" },
  { name: { en: "An ecosystem", zh: "一个生态系统" }, watts: 1e11, gloss: { en: "A rainforest as one vast, slow, distributed computation.", zh: "一片雨林，是一场庞大、缓慢、分布式的计算。" }, accent: "#9bf7f0" },
  { name: { en: "Human civilization", zh: "人类文明" }, watts: 2e13, gloss: { en: "The total power flowing through the human enterprise.", zh: "流经整个人类事业的总功率。" }, accent: "#ffce82" },
  { name: { en: "A star", zh: "一颗恒星" }, watts: 3.8e26, gloss: { en: "The furnace at the top of every energy chain.", zh: "位于每一条能量链顶端的熔炉。" }, accent: "#c861ff" },
];

/* ============================================================
   META-MODEL — CIVILIZATION ENERGY CAPACITY
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; pre: number; industrial: number; frontier: number };
export const CAPACITIES: Capacity[] = [
  { sym: "C", name: { en: "Capture", zh: "捕获" }, gloss: { en: "How much raw energy a society can take from the world.", zh: "一个社会能从世界中取得多少原始能量。" }, pre: 18, industrial: 70, frontier: 92 },
  { sym: "S", name: { en: "Storage", zh: "储存" }, gloss: { en: "Holding energy across time — from grain to batteries.", zh: "跨越时间地保有能量——从粮食到电池。" }, pre: 22, industrial: 55, frontier: 84 },
  { sym: "T", name: { en: "Transmission", zh: "输送" }, gloss: { en: "Moving energy across space, fast and lossless.", zh: "跨越空间地搬运能量，快速而无损。" }, pre: 12, industrial: 75, frontier: 90 },
  { sym: "K", name: { en: "Computation", zh: "计算" }, gloss: { en: "Spending energy to process information and decide.", zh: "花费能量去处理信息、作出决策。" }, pre: 8, industrial: 40, frontier: 95 },
  { sym: "E", name: { en: "Entropy mgmt", zh: "熵管理" }, gloss: { en: "Wringing useful work from each joule before it degrades.", zh: "在每一焦耳退化之前，从中榨取有用的功。" }, pre: 15, industrial: 60, frontier: 82 },
  { sym: "I", name: { en: "Infrastructure", zh: "基础设施" }, gloss: { en: "The physical scale of the energy system itself.", zh: "能量系统本身的物理规模。" }, pre: 14, industrial: 72, frontier: 88 },
  { sym: "O", name: { en: "Coordination", zh: "协调" }, gloss: { en: "Organizing many parts into one coherent energy economy.", zh: "把众多部分组织成一个连贯的能量经济体。" }, pre: 20, industrial: 58, frontier: 86 },
];

/* ============================================================
   RECURSIVE ENERGY ENGINE — one transformation, every scale
   (the capstone simulation: energy re-organizing itself layer by layer)
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "vac", name: { en: "Quantum vacuum", zh: "量子真空" }, scale: { en: "10⁻³⁵ m · fields", zh: "10⁻³⁵ 米 · 场" }, move: { en: "Energy borrows itself from uncertainty — fields fluctuate, the ground floor of everything.", zh: "能量从不确定性中向自己借取——场涨落不止，是万物的底层。" }, color: "#c861ff" },
  { k: "mass", name: { en: "Mass & particles", zh: "质量与粒子" }, scale: { en: "10⁻¹⁵ m · E = mc²", zh: "10⁻¹⁵ 米 · E = mc²" }, move: { en: "Energy condenses into matter; particles are standing waves of frozen energy.", zh: "能量凝结为物质；粒子，是凝固能量的驻波。" }, color: "#d98cff" },
  { k: "star", name: { en: "Stars", zh: "恒星" }, scale: { en: "10⁹ m · fusion", zh: "10⁹ 米 · 聚变" }, move: { en: "Gravity ignites fusion; a sliver of mass becomes the light that powers everything downstream.", zh: "引力点燃聚变；一小撮质量化为光，为下游的一切供能。" }, color: "#ff9e2c" },
  { k: "chem", name: { en: "Chemistry", zh: "化学" }, scale: { en: "10⁻⁹ m · bonds", zh: "10⁻⁹ 米 · 化学键" }, move: { en: "Starlight and stardust assemble molecules — energy stored in the geometry of bonds.", zh: "星光与星尘组装出分子——能量被储存于化学键的几何之中。" }, color: "#ffb74d" },
  { k: "life", name: { en: "Life", zh: "生命" }, scale: { en: "10⁻⁶–10⁰ m · ATP", zh: "10⁻⁶–10⁰ 米 · ATP" }, move: { en: "A chemical system captures a gradient and spends it to hold its own order against decay.", zh: "一个化学系统捕获梯度，并花费它，以维系自身的秩序、对抗衰败。" }, color: "#5cf0e6" },
  { k: "brain", name: { en: "Brains", zh: "大脑" }, scale: { en: "~20 W · neurons", zh: "约 20 瓦 · 神经元" }, move: { en: "Energy is spent to build and run a model of the world — prediction as metabolism.", zh: "能量被花费，去构建并运行一个关于世界的模型——预测，即代谢。" }, color: "#9bf7f0" },
  { k: "civ", name: { en: "Civilization", zh: "文明" }, scale: { en: "10¹³ W · grids", zh: "10¹³ 瓦 · 电网" }, move: { en: "Many minds pool captured energy to build complexity no single body could afford.", zh: "众多心智汇集所捕获的能量，去建造任何单一躯体都负担不起的复杂度。" }, color: "#ffce82" },
  { k: "compute", name: { en: "Computation & AI", zh: "计算与 AI" }, scale: { en: "kT·ln2 / bit", zh: "每比特 kT·ln2" }, move: { en: "Energy is spent to process information — cognition manufactured as an industrial output.", zh: "能量被花费，去处理信息——认知，作为一种工业产出被制造出来。" }, color: "#2de2d6" },
  { k: "planet", name: { en: "Planetary grid", zh: "行星电网" }, scale: { en: "10¹⁷ W · Type I", zh: "10¹⁷ 瓦 · I 型" }, move: { en: "A whole planet's energy is routed and balanced as one programmable network.", zh: "一整颗行星的能量，被作为一张可编程网络来路由与平衡。" }, color: "#14b8c4" },
  { k: "cosmic", name: { en: "Cosmic-scale mind", zh: "宇宙级心智" }, scale: { en: "10²⁶ W · Type II–III", zh: "10²⁶ 瓦 · II–III 型" }, move: { en: "A civilization treats stars as power plants — energy management at the scale of the sky.", zh: "一个文明把恒星当作发电厂——在天空的尺度上进行能量管理。" }, color: "#e8bcff" },
];
