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
          50: '#FCF9F3',
          100: '#F7F3EA',
          200: '#F2ECE0',
          300: '#DDD4C3',
          400: '#CFC5B2',
        },
        charcoal: {
          DEFAULT: '#161615',
          light: '#2A2A27',
          muted: '#4A4741',
        },
        sage: {
          DEFAULT: '#3F5936',
          light: '#9BB490',
          dark: '#32472B',
        },
        taupe: {
          DEFAULT: '#6C665C',
          light: '#8E8577',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
