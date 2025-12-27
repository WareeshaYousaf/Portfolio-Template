/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],

  theme: {
    extend: {
      spacing: {
        "custom-size": "50rem",
        "new-custom-size": "30rem",
      },
      inset: {
        "1/5": "20%",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        clicker: ["Clicker Script", "cursive"],
      },
      keyframes: {
        slideSection: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        slideSection: "slideSection  1s ease ",
      },
    },
  },
  plugins: [],
};
