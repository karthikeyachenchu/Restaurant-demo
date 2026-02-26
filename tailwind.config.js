/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf9e7',
          100: '#fbf0c3',
          200: '#f7e08a',
          300: '#f2c54a',
          400: '#eba626',
          500: '#d4a012',
          600: '#b8830d',
          700: '#94620d',
          800: '#7a4e11',
          900: '#674114',
        },
        dark: {
          50: '#f6f6f7',
          100: '#e2e3e5',
          200: '#c4c7cc',
          300: '#9ea3ab',
          400: '#757b86',
          500: '#575e6b',
          600: '#454c5a',
          700: '#3a414d',
          800: '#1f252d',
          900: '#0d1117',
          950: '#080b10',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Cormorant Garamond', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(212, 160, 18, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(212, 160, 18, 0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-gradient': 'linear-gradient(135deg, #d4a012 0%, #f2c54a 50%, #d4a012 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0d1117 0%, #1f252d 100%)',
      },
    },
  },
  plugins: [],
}
