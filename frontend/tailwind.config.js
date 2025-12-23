/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#050816',
        surface: '#0f172a',
        accent: '#38bdf8',
        accentSoft: '#0ea5e9'
      },
      boxShadow: {
        '3d-soft': '0 20px 60px rgba(15,23,42,0.85)',
        'glass': '0 18px 45px rgba(15,23,42,0.65)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
};
