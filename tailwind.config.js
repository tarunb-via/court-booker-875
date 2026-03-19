/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        court: {
          50: '#eefbf3',
          100: '#d7f5e2',
          200: '#b2ebc8',
          300: '#7fdaa4',
          400: '#49c67b',
          500: '#22a95f',
          600: '#17874b',
          700: '#146b3d',
          800: '#145533',
          900: '#12462c'
        },
        clay: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12'
        },
        night: {
          500: '#1f2937',
          700: '#111827',
          900: '#030712'
        }
      },
      boxShadow: {
        glow: '0 20px 45px -20px rgba(34, 169, 95, 0.45)',
      },
    },
  },
  plugins: [],
};
