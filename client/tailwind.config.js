/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas:  '#f0f2f4',
        surface: '#ffffff',
        raised:  '#f8f9fa',
        topbar:  '#1b3a5c',
        ink:     '#1d2533',
        subtle:  '#3d4a5c',
        muted:   '#6b7a8d',
        border:  '#dde1e7',
        divider: '#eaecef',
        primary: {
          DEFAULT: '#0070d2',
          hover:   '#005fb2',
          light:   '#e8f4fd',
          dark:    '#004c8c',
        },
        status: {
          critical: '#b91c1c',
          high:     '#c2410c',
          medium:   '#b45309',
          low:      '#15803d',
          info:     '#0369a1',
          purple:   '#7e22ce',
          teal:     '#0f766e',
        },
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
