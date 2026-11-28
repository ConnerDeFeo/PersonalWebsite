/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aqua: {
          DEFAULT: '#00B3B3', // decorative accents only (low contrast on white)
          deep: '#007A7A', // text and button fills
          dark: '#006363', // hover
          soft: '#E6F7F7',
        },
        ink: '#0B1215',
        graphite: '#4A5560',
        mist: '#667079',
        cloud: '#F5F7F8',
        line: '#E6EAEC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 18px 40px -18px rgba(11, 18, 21, 0.18)',
      },
    },
  },
  plugins: [],
};
