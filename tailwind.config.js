/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gap: {
        '1': '0.25rem',
      },
      colors: {
        white: '#ffffff',
      },
    },
  },
  plugins: [],
}
