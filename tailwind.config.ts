import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        chrono: {
          cream: '#F5E9D8',
          burntOrange: '#D94E28',
          signalRed: '#D62828',
          mustard: '#F4B400',
          olive: '#687864',
          navy: '#13293D',
          black: '#111111',
          paper: '#EFE3D3',
          paperDark: '#0A121A',
        },
        accent: {
          electricBlue: '#00D2FF',
          hotPink: '#FF007A',
          neonLime: '#CCFF00',
        },
      },
      fontFamily: {
        anton: ['var(--font-anton)', 'Impact', 'sans-serif'],
        bebas: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        grotesk: ['var(--font-space-grotesk)', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'monospace'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        constructivist: '6px 6px 0px #111111',
        'constructivist-lg': '10px 10px 0px #111111',
        'constructivist-red': '6px 6px 0px #D62828',
        'constructivist-orange': '6px 6px 0px #D94E28',
        'constructivist-yellow': '6px 6px 0px #F4B400',
        'constructivist-blue': '6px 6px 0px #00D2FF',
        poster: '12px 12px 0px rgba(17, 17, 17, 0.9)',
      },
      backgroundImage: {
        'halftone-dots': 'radial-gradient(#111111 1.5px, transparent 1.5px)',
        'diagonal-stripes': 'repeating-linear-gradient(45deg, #111111, #111111 10px, transparent 10px, transparent 20px)',
        'diagonal-red': 'repeating-linear-gradient(-45deg, #D62828, #D62828 12px, transparent 12px, transparent 24px)',
        'diagonal-yellow': 'repeating-linear-gradient(45deg, #F4B400, #F4B400 12px, #111111 12px, #111111 24px)',
      },
      backgroundSize: {
        halftone: '16px 16px',
        stripes: '30px 30px',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'poster-shift': 'posterShift 12s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(0.5deg)' },
        },
        posterShift: {
          '0%': { filter: 'contrast(100%) brightness(100%)' },
          '50%': { filter: 'contrast(108%) brightness(98%)' },
          '100%': { filter: 'contrast(102%) brightness(102%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
