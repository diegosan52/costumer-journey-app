/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        'phase': {
          1: '#ECFDF5', // Awareness (green-ish light)
          2: '#F0F9FF', // Consideration (blue-ish light)
          3: '#FFF7ED', // Convert (orange-ish light)
          4: '#F5F3FF', // Loyalty (purple-ish light)
          5: '#FFF1F2', // Advocacy (red-ish/pink light)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
