import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#070812",
          elevated: "#0D1021",
          subtle: "#13172E",
        },
        border: {
          subtle: "rgba(148, 163, 184, 0.16)",
          strong: "rgba(148, 163, 184, 0.3)",
        },
        accent: {
          cyan: "#06B6D4",
          violet: "#8B5CF6",
          magenta: "#EC4899",
          emerald: "#10B981",
          lime: "#22C55E",
        },
      },
      fontFamily: {
        display: [
          "var(--font-space-grotesk)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(18px, -22px, 0) scale(1.06)" },
        },
        floatReverse: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-20px, 18px, 0) scale(0.95)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite",
        "float-slow": "floatSlow 14s ease-in-out infinite",
        "float-reverse": "floatReverse 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
