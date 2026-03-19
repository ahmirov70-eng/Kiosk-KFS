/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kfc-red': '#E4002B',
        'kfc-green': '#8DB601', // KFC green for "Place Order"
        'kfc-dark': '#202124',
        'kfc-gray': '#F4F4F4',
      },
      borderRadius: {
        'kiosk': '40px',
      },
      fontFamily: {
        'oswald': ['Oswald', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
