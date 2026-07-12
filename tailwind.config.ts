import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1B3FAE",
          "blue-dark": "#14308C",
          navy: "#0D1F5C",
          "navy-deep": "#081540",
          gold: "#D9A62E",
          "gold-light": "#F0C24B",
          cream: "#F8F9FC",
        },
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(13, 31, 92, 0.08)",
        "card-hover": "0 12px 40px rgba(13, 31, 92, 0.14)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "slide-down": "slide-down 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
