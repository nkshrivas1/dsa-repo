/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#070b14',
        abyss: '#0c1222',
        surface: '#111a2e',
        elevated: '#182440',
        border: 'rgba(148, 163, 184, 0.14)',
        accent: {
          cyan: '#22d3ee',
          indigo: '#818cf8',
          emerald: '#34d399',
          amber: '#fbbf24',
          rose: '#fb7185',
          violet: '#a78bfa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(34, 211, 238, 0.16)',
        'glow-indigo': '0 0 30px rgba(129, 140, 248, 0.2)',
      },
    },
  },
  plugins: [],
};
