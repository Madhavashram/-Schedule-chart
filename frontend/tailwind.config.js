/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'studio-darker': '#0a0a0a',
        'studio-dark': '#121212',
        'studio-medium': '#1a1a1a',
        'studio-light': '#2a2a2a',
        'studio-accent': '#6366f1',
        'studio-accentHover': '#4f46e5',
      }
    },
  },
  plugins: [],
}
