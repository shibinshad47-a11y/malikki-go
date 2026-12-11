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
        mango: {
          DEFAULT: "#FFC928",
          deep: "#D6AA42",
        },
        luxury: {
          black: "#080808",
          charcoal: "#121212",
        },
        gold: {
          DEFAULT: "#D6AA42",
          light: "#FFE082",
          dark: "#9F7B22",
        },
        cream: {
          DEFAULT: "#F8F7F2",
          soft: "#FFFFFF",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "1440px",
        ultrawide: "2400px",
      },
      keyframes: {
        shimmerSweep: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.06)" },
        },
      },
      animation: {
        "shimmer-sweep": "shimmerSweep 5.5s ease-in-out infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-gold": "pulseGold 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
