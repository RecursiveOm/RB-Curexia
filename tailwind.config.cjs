/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx,html}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      colors: {
        void: '#0B0314',
        voidDeep: '#140626',
        lavenderBg: '#F8F6FF',
        ink: '#120724',
        magenta: '#D946EF',
        violet: '#9333EA',
        peach: '#FDBA74',
        obsidian: '#0B0314',
        amethyst: '#140626',
        royal: '#1D0A38',
        bone: '#F8F5FF',
        champagne: '#ede8d0',
        stonewarm: '#b6a9cc',
        crimson: '#b91c2c'
      }
    }
  },
  plugins: []
};
