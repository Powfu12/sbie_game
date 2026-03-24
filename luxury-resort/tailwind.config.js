/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50:  '#fdf8f0',
          100: '#faefd8',
          200: '#f4ddb0',
          300: '#ecc77f',
          400: '#e2a94d',
          500: '#d9912a',
          600: '#c07520',
          700: '#9f5b1d',
          800: '#82491f',
          900: '#6b3d1c',
        },
        ocean: {
          50:  '#eff8ff',
          100: '#dbeffe',
          200: '#bfe3fd',
          300: '#94d2fc',
          400: '#60b8f9',
          500: '#3b9cf5',
          600: '#1e7ce9',
          700: '#1765d6',
          800: '#1950ad',
          900: '#1b4589',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light:   '#e0c070',
          dark:    '#a07830',
        },
        cream: '#fdf6e3',
      },
      fontFamily: {
        serif:  ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:   ['Inter', 'system-ui', 'sans-serif'],
        display:['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in':      'fadeIn 0.8s ease-in-out',
        'slide-up':     'slideUp 0.8s ease-out',
        'slide-down':   'slideDown 0.5s ease-out',
        'float':        'float 6s ease-in-out infinite',
        'shimmer':      'shimmer 2s linear infinite',
        'pulse-slow':   'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' },                 '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(40px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-15px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      backgroundImage: {
        'gradient-radial':   'radial-gradient(var(--tw-gradient-stops))',
        'gradient-shimmer':  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
      },
    },
  },
  plugins: [],
};
