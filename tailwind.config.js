/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        outfit: ["Outfit", "sans-serif"],
      },
      colors: {
        blue: "#213981",
        grey: {
          DEFAULT: "#00000080",
          100: "#00000070",
          200: "#00000040",
          300: "#00000010",
        },
        greyBtn : "#2F2F2F",
      },
    },
  },
  plugins: [],
}

