/** @type {import('tailwindcss').Config} */
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Wskaż pliki Reacta, w których będzie używany Tailwind
  ],
  theme: {
    extend: {
      boxShadow: {
        "custom-inset":
          "inset 0px 0px 48px 4px rgba(20, 21, 29, 1), 0px 0px 65px 34px rgba(20, 21, 29, 0.2)",
      },
    },
  },
  plugins: [],
};
