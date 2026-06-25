// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: 'hsl(260, 80%, 60%)',
          50: 'hsl(260, 80%, 97%)',
          100: 'hsl(260, 80%, 92%)',
          200: 'hsl(260, 80%, 82%)',
          300: 'hsl(260, 80%, 72%)',
          400: 'hsl(260, 80%, 65%)',
          500: 'hsl(260, 80%, 60%)',
          600: 'hsl(260, 80%, 50%)',
          700: 'hsl(260, 80%, 40%)',
          800: 'hsl(260, 80%, 30%)',
          900: 'hsl(260, 80%, 20%)',
        },
        secondary: {
          DEFAULT: 'hsl(180, 70%, 50%)',
          50: 'hsl(180, 70%, 95%)',
          100: 'hsl(180, 70%, 88%)',
          200: 'hsl(180, 70%, 75%)',
          300: 'hsl(180, 70%, 62%)',
          400: 'hsl(180, 70%, 55%)',
          500: 'hsl(180, 70%, 50%)',
          600: 'hsl(180, 70%, 42%)',
          700: 'hsl(180, 70%, 34%)',
          800: 'hsl(180, 70%, 26%)',
          900: 'hsl(180, 70%, 18%)',
        },
        surface: {
          DEFAULT: 'hsl(240, 10%, 98%)',
          dark: 'hsl(240, 15%, 10%)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(135deg, hsl(260, 80%, 60%) 0%, hsl(210, 80%, 55%) 50%, hsl(180, 70%, 50%) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
