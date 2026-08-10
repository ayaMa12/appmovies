/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      sm: "400px",
      md: "768px",
      lg: "876px",
      xl: "1440px",
    },
    extend: {
      colors: {
        joker: "#ec4899",
      },
    },
  },

  plugins: [],
};
