/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        ink: '#071014',
        orbit: '#09131f',
        mint: '#5EF3B4',
        cyan: '#55D7FF',
        coral: '#FF7A6B',
        amber: '#FFD166',
        lilac: '#B69CFF'
      },
      boxShadow: {
        glow: '0 0 48px rgba(85, 215, 255, 0.22)',
        mint: '0 0 34px rgba(94, 243, 180, 0.18)'
      }
    }
  },
  plugins: []
};
