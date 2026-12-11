/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#E9EDDC',
          500: '#65743A',
          700: '#46552A',
        },
        agri: {
          background: '#F8F9F4',
          text: '#242820',
          muted: '#73786B',
          border: '#E5E8DD',
        },
      },
    },
  },
  plugins: [],
};
