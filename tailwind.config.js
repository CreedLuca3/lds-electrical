/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#C41E1E', light: '#D93030', dark: '#A01818' },
        dark: { DEFAULT: '#1A1A1A', light: '#2D2D2D', muted: '#3A3A3A' },
        cream: { DEFAULT: '#FAFAFA', dark: '#F0F0F0' },
        ink: '#1A1A1A',
        muted: '#6B7280',
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
