/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef3ff',
          100: '#dbe7ff',
          200: '#b8d0ff',
          300: '#93b8ff',
          400: '#6a9aff',
          500: '#4a7dff',
          600: '#345fe6',
          700: '#2949b4',
          800: '#223c90',
          900: '#1f3576',
        },
      },
      boxShadow: {
        soft: '0 4px 16px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl: '14px',
      },
    },
  },
} as const


