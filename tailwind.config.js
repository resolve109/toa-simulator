/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        osrs: {
          gold: '#FFB000',
          red: '#FF0000',
          green: '#00FF00',
          blue: '#0080FF',
          brown: '#8B4513',
          darkbrown: '#4A2511',
        }
      },
      fontFamily: {
        osrs: ['Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
