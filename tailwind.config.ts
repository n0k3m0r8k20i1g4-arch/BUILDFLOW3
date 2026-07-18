import type { Config } from "tailwindcss";

// Design tokens live here so any *new* component (including future AI
// features) can stay visually consistent with the existing hand-tuned
// CSS in styles/globals.css just by using Tailwind utilities like
// `bg-navy-950` or `text-gold-500` instead of duplicating raw hex values.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0B1226",
          900: "#111A3A",
          800: "#1C2A5E",
          700: "#2A3C7C",
        },
        gold: {
          300: "#F3D99B",
          400: "#E8C077",
          500: "#D4A657",
        },
        paper: {
          DEFAULT: "#F9F9FC",
          dim: "#F1F1F7",
        },
        ink: {
          DEFAULT: "#14162B",
          soft: "#5B5E7A",
          faint: "#9497B0",
        },
        accent: {
          violet: "#6C63FF",
          violetDeep: "#4B3B8F",
          coral: "#FF7A59",
          teal: "#2FB6A5",
        },
        line: "#E7E7F0",
      },
      fontFamily: {
        display: ["var(--font-zen-old-mincho)", "serif"],
        body: ["var(--font-zen-kaku-gothic)", "var(--font-inter)", "sans-serif"],
        latin: ["var(--font-fraunces)", "serif"],
        sc: ["var(--font-noto-sc)", "sans-serif"],
        kr: ["var(--font-noto-kr)", "sans-serif"],
      },
      borderRadius: {
        lg2: "22px",
        md2: "14px",
        sm2: "9px",
      },
      boxShadow: {
        soft: "0 14px 34px -14px rgba(17,26,58,0.22)",
        card: "0 8px 20px -10px rgba(17,26,58,0.16)",
      },
      keyframes: {
        flow: { to: { "stroke-dashoffset": "-260" } },
        shimmer: {
          from: { "background-position": "0% 0" },
          to: { "background-position": "-200% 0" },
        },
        blink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.3" } },
        pulse2: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.55" } },
      },
      animation: {
        flow: "flow 3.6s linear infinite",
        shimmer: "shimmer 1.1s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
        pulse2: "pulse2 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
