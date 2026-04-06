/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'vt323': ['"VT323"', 'monospace'],
      },
      colors: {
        mc: {
          green: 'var(--color-green)',
          darkGreen: 'var(--color-darkGreen)',
          dirt: 'var(--color-dirt)',
          wood: 'var(--color-wood)',
          stone: 'var(--color-stone)',
          darkStone: 'var(--color-darkStone)',
          gold: 'var(--color-gold)',
          exp: 'var(--color-exp)',
          obsidian: 'var(--color-obsidian)',
        }
      },
      boxShadow: {
        'pixel-light': '4px 4px 0px 0px rgba(0, 0, 0, 0.2)',
        'pixel-dark': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
        'pixel-inset': 'inset 4px 4px 0px 0px rgba(0,0,0,0.4)',
        'pixel-focus': '0 0 0 4px rgba(74, 222, 128, 0.5)',
      }
    },
  },
  plugins: [],
}
