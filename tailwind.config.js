/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#102F51', 950: '#071628', 900: '#0B2340', 800: '#102F51', 700: '#1C4A7A', 600: '#2A5F96' },
        gold: { DEFAULT: '#B08A4E', 300: '#D9BE8C', 400: '#C6A26A', 500: '#B08A4E', 600: '#8F6E3A' },
        zgreen: { DEFAULT: '#5AA83C', 300: '#9BD283', 500: '#5AA83C', 600: '#44862C' },
        teal: { DEFAULT: '#00798B', 400: '#00A9C6' },
        ink: '#263F55', mist: '#607286', paper: '#F7F5F0', cloud: '#EEF4F7', ivory: '#FBF8F1',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'] },
      maxWidth: { shell: '1240px' },
      boxShadow: {
        lift: '0 22px 48px -22px rgba(16,47,81,0.38)',
        soft: '0 1px 2px rgba(16,47,81,0.04), 0 8px 24px -12px rgba(16,47,81,0.14)',
        glow: '0 0 0 1px rgba(176,138,78,0.35), 0 20px 60px -20px rgba(176,138,78,0.45)',
        panel: '0 40px 80px -30px rgba(7,22,40,0.55)',
      },
    },
  },
  plugins: [],
};
