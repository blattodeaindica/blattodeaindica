import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18211d",
        moss: "#4f6b54",
        fern: "#748f68",
        clay: "#a05f42",
        shell: "#f7f4ed",
        paper: "#fffcf5",
        specimen: "#d7c9aa"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(24, 33, 29, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
