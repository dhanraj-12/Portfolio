/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#FDFBF7',
          100: '#F5F0E8',
          200: '#EBE5DA',
          300: '#DCD4C4',
          400: '#C4B9A6',
        },
        charcoal: {
          DEFAULT: '#1C1C1C',
          light: '#2A2A2A',
          muted: '#4A4A4A',
        },
        sage: {
          DEFAULT: '#7C8C6E',
          light: '#A3B19B',
          dark: '#5A6B4E',
        },
        taupe: {
          DEFAULT: '#8B7E74',
          light: '#A89E94',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
