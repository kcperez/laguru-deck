/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eeebfa',
          100: '#c7bbf0',
          200: '#bea5fa',
          300: '#a699d1',
          400: '#7463ad',
          500: '#706594',
          600: '#443770',
          700: '#3b2d72',
          800: '#2a1d55',
          900: '#1a1038',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
