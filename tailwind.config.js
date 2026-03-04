/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        foreground: "#000000",
        accent: "#ff1033"
      },
      fontFamily: {
        sans: ["Switzer", "system-ui", "sans-serif"],
        heading: ["Khand", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

