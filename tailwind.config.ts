import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-newsreader)", "Georgia", "serif"],
      },
      colors: {
        background: "#FDF9F2",
        foreground: "#1C1C18",
        primary: {
          DEFAULT: "#C31161",
          hover: "#A30E51",
          deep: "#8F0B46",
          soft: "#FCE4EC",
        },
        gold: "#B89762",
        surface: "#FDF9F2",
        "surface-low": "#F6F0E4",
        sand: "#EBE3D3",
        stone: "#E4E4E7",
        muted: "#4F4449",
      },
      boxShadow: {
        card: "0 18px 50px -18px rgba(28, 28, 24, 0.22)",
        cta: "0 12px 28px -10px rgba(195, 17, 97, 0.6)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
