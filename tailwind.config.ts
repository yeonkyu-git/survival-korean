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
          DEFAULT: "#00C896",
          dark: "#00A87E",
          light: "#E6FBF4",
        },
        ink: {
          DEFAULT: "#191F28",
          muted: "#4E5968",
          faint: "#8B95A1",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
