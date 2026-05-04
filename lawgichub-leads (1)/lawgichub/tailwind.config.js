/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#0d1421',
          light: '#162032',
          muted: '#1e2d42',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light: '#e8c96a',
          faint: '#f5e9c4',
        },
        cream: {
          DEFAULT: '#f5f3ee',
          dark: '#eceae4',
        },
      },
    },
  },
  plugins: [],
};
