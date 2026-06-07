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
        surface: {
          DEFAULT: "#F2E9E1",
          raised: "#E8DDD3",
          card: "#FFFCF9",
        },
        ink: {
          DEFAULT: "#2A231C",
          muted: "#6B5E52",
          subtle: "#8A7B6E",
        },
        line: "#DDD0C4",
        accent: {
          gold: "#B8956A",
          "gold-light": "#D4B87A",
          "gold-dark": "#8F6F35",
          bronze: "#A67C52",
          copper: "#C9A86C",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(184,149,106,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(184,149,106,0.06) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,168,108,0.25), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(184,149,106,0.12), transparent)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      boxShadow: {
        card: "0 1px 0 rgba(42,35,28,0.04), 0 8px 32px rgba(42,35,28,0.06)",
        "card-hover":
          "0 1px 0 rgba(184,149,106,0.2), 0 12px 40px rgba(184,149,106,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
