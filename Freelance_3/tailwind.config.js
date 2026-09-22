/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF8F5',
          light: '#FDFBF7',
          dark: '#F2EDE4',
        },
        charcoal: {
          DEFAULT: '#171717',
          light: '#262626',
          muted: '#3B3B3B',
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#D8B673',
          dark: '#9E7D3B',
        },
        sand: {
          DEFAULT: '#9C8E7D',
          light: '#D4C5B9',
          dark: '#6E6254',
        },
        emerald: {
          dark: '#1C2E2A',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(23, 23, 23, 0.08)',
        'luxury-hover': '0 30px 60px -12px rgba(23, 23, 23, 0.15)',
        'gold-glow': '0 10px 30px -5px rgba(197, 160, 89, 0.3)',
      },
      aspectRatio: {
        'portrait': '3 / 4',
        'wide': '16 / 9',
        'banner': '21 / 9',
      }
    },
  },
  plugins: [],
}
