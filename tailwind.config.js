/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        obsidian: '#0A0A0A',
        charcoal: '#121212',
        surfaceDark: '#181818',
        ivory: '#F7F5F0',
        stoneCard: '#EFECE6',
        sand: '#E6D7C3',
        espresso: '#3B2314',
        cognac: '#8B5A2B',
        taupe: '#6B655E',
      },
      letterSpacing: {
        luxury: '0.18em',
        widestLuxury: '0.24em',
      },
    },
  },
  plugins: [],
};
