import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#10212B",
          50: "#F2F5F7",
          100: "#E1E8EC",
          200: "#C2D0D8",
          300: "#9FB5C1",
          400: "#6F8E9F",
          500: "#44697F",
          600: "#2B4B5D",
          700: "#1C3644",
          800: "#152834",
          900: "#10212B",
          950: "#0A151C",
        },
        charcoal: {
          DEFAULT: "#1B252A",
          light: "#253238",
          dark: "#131C20",
        },
        ivory: {
          DEFAULT: "#F7F4ED",
          light: "#FCFAF6",
          dark: "#EFEAE0",
        },
        beige: {
          DEFAULT: "#EDE8DD",
          light: "#F5F2EA",
          dark: "#E2DACB",
        },
        gold: {
          DEFAULT: "#B58A3A",
          light: "#C9A155",
          dark: "#967029",
          muted: "rgba(181, 138, 58, 0.15)",
        },
        mutedText: "#5F625F",
        borderLight: "#E5DFD3",
        borderDark: "rgba(255, 255, 255, 0.12)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widestPlus: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;
