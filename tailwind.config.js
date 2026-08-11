/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#FFC107",
          dark: "#E0A800",
          soft: "#FFF8E1",
        },
        navy: {
          950: "#141414",
          900: "#2D2D2D",
          800: "#3A3A3A",
          700: "#4A4A4A",
          600: "#545454",
          500: "#6B6B6B",
          100: "#F0EEEA",
          50: "#F7F6F3",
        },
        /* Keep teal aliases mapped to charcoal brand tones */
        teal: {
          950: "#141414",
          900: "#2D2D2D",
          800: "#3A3A3A",
          700: "#4A4A4A",
          600: "#545454",
          500: "#6B6B6B",
          100: "#F0EEEA",
        },
        coral: {
          DEFAULT: "#FFC107",
          dark: "#E0A800",
        },
        ink: {
          DEFAULT: "#2D2D2D",
          soft: "#4A4A4A",
          mute: "#6B6B6B",
        },
        paper: {
          DEFAULT: "#F7F6F3",
          card: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(10, 42, 92, 0.28)",
        lift: "0 18px 50px -18px rgba(11, 18, 32, 0.3)",
      },
    },
  },
  plugins: [],
};
