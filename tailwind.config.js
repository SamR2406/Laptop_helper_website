/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        accent: "#0071e3"
      },
      fontFamily: {
        sans: ["Inter", "Geist", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
