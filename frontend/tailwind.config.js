/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: "#ffaf00", // Yellow from your design
        dark: "#000000",
        light: "#f8f9fa",
      },
      fontFamily: {
        heading: ["Instrument Sans", "sans-serif"],
        body: ["Instrument Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}
