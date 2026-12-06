/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        ink: { 950: '#060607', 900: '#0b0b0d', 800: '#131316', 700: '#1c1c21', 600: '#2a2a31' },
        saffron: { 300: '#ffc678', 400: '#f7b14f', 500: '#f2a03d', 600: '#d98521' },
      },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        pop: { '0%': { transform: 'scale(.8)' }, '60%': { transform: 'scale(1.2)' }, '100%': { transform: 'scale(1)' } },
      },
      animation: { shimmer: 'shimmer 1.6s infinite', pop: 'pop .35s ease-out' },
    },
  },
  plugins: [],
};
