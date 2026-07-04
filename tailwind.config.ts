import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        milk: '#FBF6F1',
        milkDeep: '#F5EBE3',
        pink: '#E8C6C6',
        pinkDeep: '#DCA9AC',
        ink: '#1B1613',
        inkSoft: '#6E6259',
        gold: '#C6A15B',
        goldSoft: '#E4D3B0',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        utility: ['var(--font-manrope)', 'sans-serif'],
      },
      borderRadius: {
        nail: '46% 46% 46% 46% / 55% 55% 45% 45%',
      },
      keyframes: {
        sweep: {
          '0%': { left: '-60%' },
          '45%': { left: '120%' },
          '100%': { left: '120%' },
        },
        pulse2: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(0.82)', opacity: '0.6' },
        },
      },
      animation: {
        sweep: 'sweep 3.2s ease-in-out .6s 1',
        pulse2: 'pulse2 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
