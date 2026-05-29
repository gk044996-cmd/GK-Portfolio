/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgMain: '#071421',
        primary: '#22D3EE',
        secondary: '#3B82F6',
        accent: '#F59E0B',
        cardBg: '#0B2239',
        textLight: '#FFFFFF',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(7, 20, 33, 0.7)',
        'glow-primary': '0 0 25px rgba(34, 211, 238, 0.2)',
        'glow-secondary': '0 0 25px rgba(59, 130, 246, 0.2)',
        'glow-accent': '0 0 25px rgba(245, 158, 11, 0.2)',
      }
    },
  },
  plugins: [],
}
