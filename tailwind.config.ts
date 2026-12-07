import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172A3B",
        paper: "#F7F4EC",
        card: "#FFFFFF",
        line: "#E5E3DC",
        pine: "#167F7B",
        pine2: "#F7F4EC",
        sand: "#8A7350",
        mute: "#687584",
        navy: "#10243A",
        navy2: "#183650",
        ivory: "#F7F4EC",
        gold: "#C78B38",
        teal: "#167F7B",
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
        site: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;
