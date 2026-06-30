/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#dce6ff',
          200: '#b9cdff',
          300: '#85a9ff',
          400: '#507bff',
          500: '#2651ff',
          600: '#0d30f5',
          700: '#0a22e1',
          800: '#0f1eb6',
          900: '#121f8f',
          950: '#0d1460',
        },
      },
    },
  },
  plugins: [],
}
