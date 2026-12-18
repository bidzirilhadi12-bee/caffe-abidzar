import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        cream: { DEFAULT: "#FAF7F2", primary: "#FAF7F2", surface: "#F2ECE1" },
        sand: { DEFAULT: "#E4DDD0", border: "#E4DDD0" },
        espresso: { DEFAULT: "#231F20", band: "#231F20" },
        roast: { muted: "#6E655F" },
        terracotta: { DEFAULT: "#B86B4B", dark: "#925036", hover: "#925036" },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "Arial", "sans-serif"],
      },
      borderRadius: { card: "12px", panel: "16px" },
      boxShadow: { soft: "0 12px 32px rgba(35, 31, 32, 0.08)" },
    },
  },
  plugins: [],
};

export default config;
