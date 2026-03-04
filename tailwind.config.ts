import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#4ADE80",
          dark: "#22C55E",
        },
        dark: {
          DEFAULT: "#1A1A1A",
          lighter: "#2A2A2A",
        },
      },
    },
  },
  plugins: [],
};
export default config;
