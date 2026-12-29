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
        brand: {
          primary: "#A3342D",
          hover: "#911B13",
          cream: "#F1E8DB",
          "cream-soft": "#F9F9F1",
          peach: "#FBCBA4",
          border: "#E5E5DC",
          muted: "#7A7A7A",
          slate: "#54595F",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-kumbh)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
