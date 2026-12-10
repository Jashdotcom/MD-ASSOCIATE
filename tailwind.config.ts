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
          DEFAULT: "#342C58",
          50: "#F4F3F8",
          100: "#E5E3F0",
          200: "#CBC7E0",
          300: "#A49DC7",
          400: "#7A71A6",
          500: "#584E86",
          600: "#433A6E",
          700: "#342C58",
          800: "#292246",
          900: "#211B3A",
          950: "#17122B",
        },
        brand: {
          DEFAULT: "#00A0E3",
          hover: "#0086C0",
          dark: "#0070A3",
          light: "#38B6EC",
          pale: "#E6F5FD",
        },
        ice: {
          DEFAULT: "#F2F8FC",
          light: "#F7FBFE",
          dark: "#E6F2FA",
        },
        charcoal: {
          DEFAULT: "#262936",
          light: "#363A4D",
          dark: "#1A1C26",
        },
        mutedText: "#54596E",
        borderLight: "#DCE8F2",
        borderDark: "rgba(255, 255, 255, 0.14)",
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
