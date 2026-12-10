import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          deep: "#0D0A1E",
          mid: "#15102E",
          card: "rgba(25, 19, 54, 0.62)",
        },
      },
      fontFamily: {
        display: [
          "var(--font-plus-jakarta)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -14px, 0) rotate(2deg)" },
        },
        floatAlt: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(10px, -18px, 0) rotate(-3deg)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-140%) skewX(-18deg)" },
          "100%": { transform: "translateX(260%) skewX(-18deg)" },
        },
        waterPulse: {
          "0%, 100%": { opacity: "0.45", transform: "scaleX(1)" },
          "50%": { opacity: "0.8", transform: "scaleX(1.06)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-alt": "floatAlt 9s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "water-pulse": "waterPulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
