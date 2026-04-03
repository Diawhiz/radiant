/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#E5C76B',
          500: '#D4AF37',
          600: '#B8860B',
        }
      }
    },
  },
  plugins: [],
}