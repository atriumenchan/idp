import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E1B2E",
        paper: "#F4F6FB",
        card: "#FFFFFF",
        line: "#D5DEEA",
        brand: "#4C57E8",
        tint: "#EEF0FF",
        soft: "#3E4E63",
        pine: "#4C57E8",
        pine2: "#F4F6FB",
        sand: "#5A6A80",
        mute: "#5A6A80",
        navy: "#0A1220",
        navy2: "#16243A",
        ivory: "#F7F8FC",
        gold: "#C78B38",
        teal: "#4C57E8",
        danger: "#C94C4C",
        ok: "#27866C",
        warn: "#C78B38",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 22px 50px -28px rgba(16, 36, 58, 0.45)",
      },
      maxWidth: {
        site: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
