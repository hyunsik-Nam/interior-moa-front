import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "main-1": "#ece4c2",
        "main-2": "#87a896",
        "main-3": "#426870",
        "sub-1": "#b7c6a9",
        "sub-2": "#2f4858",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Pretendard", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #426870 0%, #87a896 50%, #ece4c2 100%)",
        "gradient-dark":
          "linear-gradient(135deg, #2f4858 0%, #426870 50%, #87a896 100%)",
        "gradient-subtle":
          "linear-gradient(135deg, #ece4c2 0%, #b7c6a9 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(135, 168, 150, 0.3)",
        "glow-lg": "0 0 40px rgba(135, 168, 150, 0.4)",
        card: "0 4px 24px rgba(47, 72, 88, 0.08)",
        "card-hover": "0 8px 40px rgba(47, 72, 88, 0.16)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        shimmer: "shimmer 2s infinite linear",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
