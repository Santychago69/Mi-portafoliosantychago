/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-pink': '#b6138e',
        'custom-purple': '#6100ff',
      },
    },
    
  },
  plugins: [],
}