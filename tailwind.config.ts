import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#070B14",
        panel: "#10182A",
        line: "#1f2a44",
        text: "#E6EDF7",
        mute: "#9FB0C7",
        cyan: "#22D3EE",
        blue: "#3B82F6"
      },
      boxShadow: {
        glow: "0 0 80px rgba(34,211,238,0.14)",
        soft: "0 12px 42px rgba(7,11,20,0.45)"
      },
      backgroundImage: {
        aurora: "radial-gradient(circle at 20% 15%, rgba(34,211,238,0.24), transparent 40%), radial-gradient(circle at 75% 10%, rgba(59,130,246,0.22), transparent 42%), linear-gradient(145deg, #070B14 0%, #0B1020 60%, #0C1121 100%)"
      }
    }
  },
  plugins: []
};

export default config;
