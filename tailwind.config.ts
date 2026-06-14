import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#c0392b",
          dark: "#922b21",
          light: "#e6b0aa",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
