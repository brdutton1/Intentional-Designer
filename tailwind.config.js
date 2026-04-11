/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#2C2825',
        roseGold: '#C4956A',
        agedGold: '#B8963E',
        linen: '#F5F0E8',
        deepLinen: '#FAF7F2',
        terracotta: '#A0522D',
        stone: '#6B6560',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
