/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#18233F',
          600: '#1e2d52',
          700: '#131b30',
          800: '#0e1424',
        },
        accent: {
          DEFAULT: '#FF5A1F',
          hover: '#e64d18',
          light: '#fff0eb',
        },
        panel: '#F7EFED',
        page: '#F3F3F4',
        border: '#D8D3D1',
        muted: '#4F5565',
      },
      fontFamily: {
        sans: ['Open Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

