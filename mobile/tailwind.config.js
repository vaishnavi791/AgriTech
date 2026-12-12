/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        olive: {
          primary: '#65743A',
          dark: '#46552A',
          light: '#E9EDDC',
        },
        canvas: '#F8F9F4',
        ink: '#242820',
        muted: '#73786B',
        line: '#E5E8DD',
      },
      fontFamily: {
        heading: ['YesevaOne_400Regular'],
        body: ['Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
