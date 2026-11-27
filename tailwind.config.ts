import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#070C16",
          900: "#0B1220", // Primary background
          850: "#0F1829",
          800: "#111D30", // Secondary background
          750: "#16233B",
          700: "#1D2D49",
        },
        brand: {
          cyan: "#35D5C5",   // Innovation Cyan
          "cyan-light": "#76E5D9",
          "cyan-dark": "#1CA799",
          blue: "#3987FF",   // Electric Azure
          "blue-light": "#6EA4FF",
          mint: "#B8F3E7",   // Soft Mint
          "mint-light": "#E0FAF4",
        },
        surface: {
          light: "#F5F7FA",
          card: "#FFFFFF",
          border: "#E2E8F0",
          "border-dark": "#1E293B",
        },
        text: {
          primary: "#152238",
          muted: "#64748B",
          "dark-primary": "#F1F5F9",
          "dark-muted": "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "pulse-subtle": "pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "glow-slow": "glowSlow 5s ease-in-out infinite alternate",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glowSlow: {
          "0%": { filter: "drop-shadow(0 0 10px rgba(53, 213, 197, 0.2))" },
          "100%": { filter: "drop-shadow(0 0 25px rgba(53, 213, 197, 0.5))" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
