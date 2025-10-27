import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#07111b',
        surface: '#0f1d2a',
        'surface-muted': '#122133',
        border: '#1d2d3f',
        primary: '#4cc9f0',
        'primary-muted': '#4361ee',
        accent: '#f72585'
      },
      boxShadow: {
        glow: '0 25px 65px -20px rgba(76, 201, 240, 0.35)'
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
