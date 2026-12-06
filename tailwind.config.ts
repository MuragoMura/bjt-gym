import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: {
          0: "#06070d",
          1: "#0c0e1a",
          2: "#141833",
          3: "#1d2244",
        },
        paper: {
          DEFAULT: "#f3eee4",
          warm: "#e9dfcb",
        },
        vermillion: {
          DEFAULT: "#e0463a",
          2: "#ff7a5c",
        },
        sakura: "#ffb8c5",
        gold: "#f5c453",
        jade: "#7ad3a3",
        indigo: "#5a6cff",
        violet: "#a87bff",
        dojo: {
          text: "#f4f1ea",
          dim: "rgba(244,241,234,.62)",
          faint: "rgba(244,241,234,.36)",
          glass: "rgba(255,255,255,.06)",
          "glass-strong": "rgba(255,255,255,.10)",
          border: "rgba(255,255,255,.14)",
          "border-strong": "rgba(255,255,255,.22)",
        },
        /* Legacy aliases */
        washi: "#0c0e1a",
        kinari: "#f3eee4",
        sumiko: "rgba(244,241,234,.62)",
        shu: "#e0463a",
        kin: "#f5c453",
        kon: "#5a6cff",
        matcha: "#7ad3a3",
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans JP", "system-ui", "sans-serif"],
        jp: ["Shippori Mincho B1", "Noto Serif JP", "serif"],
        "jp-sans": ["Noto Sans JP", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 30px 80px -20px rgba(8,12,40,.85), 0 0 0 1px rgba(255,255,255,.05) inset",
      },
      borderRadius: {
        glass: "22px",
        "glass-strong": "24px",
      },
      backdropBlur: {
        glass: "22px",
        "glass-strong": "28px",
      },
    },
  },
  plugins: [],
};
export default config;
