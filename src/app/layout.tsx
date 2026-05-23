import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Energy Engine · The Nature of Energy, Motion, Transformation, Civilization & Cosmic Dynamics";
const TITLE_ZH = "能量引擎 · 能量、运动、转化、文明与宇宙动力学的本质";
const DESC =
  "A civilization-scale, bilingual exploration of energy — what it is, how it moves and degrades, how stars and life and minds capture it, and how the control of energy has shaped every civilization. Energy as one of the deepest dynamic principles through which matter moves, stars burn, life emerges, intelligence computes, and civilizations expand across reality.";

export const metadata: Metadata = {
  metadataBase: new URL("https://energy-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "energy", "thermodynamics", "entropy", "kinetic energy", "potential energy", "heat",
    "work", "force", "momentum", "fields", "radiation", "mass-energy equivalence", "E=mc2",
    "electricity", "magnetism", "nuclear fusion", "chemical energy", "metabolism", "ATP",
    "photosynthesis", "stellar energy", "supernova", "black hole", "dark energy",
    "zero-point energy", "vacuum energy", "quantum fluctuations", "Landauer limit",
    "computation energy", "AI energy", "data centers", "energy transition", "Kardashev scale",
    "Dyson sphere", "fusion reactor", "Carnot efficiency", "second law of thermodynamics",
    "energy and civilization", "energy and consciousness", "cosmic evolution",
    "能量", "热力学", "熵", "动能", "势能", "热", "功", "力", "质能方程", "电", "磁",
    "核聚变", "新陈代谢", "光合作用", "恒星能量", "黑洞", "暗能量", "零点能", "真空能",
    "量子涨落", "兰道尔极限", "计算能耗", "能源转型", "卡尔达肖夫等级", "戴森球", "聚变堆",
    "卡诺效率", "热力学第二定律", "能量与文明", "能量与意识", "宇宙演化",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Energy Engine · 能量引擎 — The Nature of Energy" }],
    title: TITLE_EN,
    description:
      "From fire to fusion. A bilingual atlas of energy — physics, thermodynamics, stars, life, civilization, computation, quantum fields, and the cosmic-scale futures of energy mastery.",
    url: "https://energy-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Energy is not merely fuel. A bilingual exploration of the dynamic principle through which matter moves, stars burn, life emerges, and civilizations expand.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#05060b" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Sora:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://energy-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
