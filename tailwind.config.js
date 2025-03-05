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
        blue: {
          DEFAULT:  "#001142", 
          light:  "#213981",
        },
        white: {
          DEFAULT:"#FFFFFF",
          100: '#FFFFFF30',
          900: '#FFFFFF90'
        },
        grey: {
          DEFAULT: "#00000080",
          100: "#00000070",
          200: "#00000040",
          300: "#00000015",
          500: "#00000050",
        },
        greyBtn : {
          DEFAULT:"#2F2F2F",
          100:"#2F2F2F80",
        },
      },
    },
  },
  plugins: [],
}

