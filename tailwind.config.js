/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stranger-red': '#E43F3F',
        'kdrama-pink': '#FFB7B2',
        'retro-dark': '#0a0a0a',
      },
      fontFamily: {
        'stranger': ['"Benguiat"', 'serif'], // I'll need to import this font or use a lookalike
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
