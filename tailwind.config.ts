import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // deep cosmic furnace void
        void: {
          950: "#05060b",
          900: "#08090f",
          800: "#0c0e16",
          700: "#131622",
          600: "#1b1f30",
          500: "#262b42",
        },
        // ember — heat, fire, radiant energy (primary signal)
        ember: {
          600: "#f97316",
          500: "#ff9e2c",
          400: "#ffb74d",
          300: "#ffce82",
        },
        // plasma — electricity, cold energy, charge
        plasma: {
          600: "#14b8c4",
          500: "#2de2d6",
          400: "#5cf0e6",
          300: "#9bf7f0",
        },
        // flux — quantum, exotic, vacuum, the violet edge of the spectrum
        flux: {
          600: "#a13aff",
          500: "#c861ff",
          400: "#d98cff",
          300: "#e8bcff",
        },
        // light text on void — warm-neutral
        ghost: {
          50: "#fbf7f1",
          100: "#f0ece3",
          200: "#cfc9bd",
          300: "#a39c8d",
          500: "#736d61",
          700: "#453f37",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Sans SC"', "sans-serif"],
      },
      boxShadow: {
        embercard: "inset 0 1px 0 rgba(255,206,130,0.07), 0 24px 60px -28px rgba(0,0,0,0.92)",
        glow: "0 0 40px -8px rgba(255,158,44,0.55)",
        glowplasma: "0 0 36px -8px rgba(45,226,214,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
