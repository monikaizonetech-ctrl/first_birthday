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
          50: '#FDFCF7',
          100: '#FAF6ED',
          200: '#F5ECE0',
          300: '#EFE2D0',
        },
        ivory: '#FFFDF9',
        peach: {
          50: '#FFF5F0',
          100: '#FFE8DF',
          200: '#FFD3C4',
          300: '#FFB8A2',
          400: '#FF9B7D',
        },
        dustypink: {
          50: '#FDF2F4',
          100: '#FCE7EB',
          200: '#F9D1DA',
          300: '#F3AEC0',
          400: '#E786A0',
        },
        sky: {
          50: '#F0F7FD',
          100: '#E1EFFB',
          200: '#C4E0F7',
          300: '#9ACAF1',
        },
        sage: {
          50: '#F4F7F4',
          100: '#E5EDE5',
          200: '#CFDEC0',
          300: '#ADC4B4',
          400: '#8BAA94',
        },
        gold: {
          100: '#FDF6E2',
          200: '#F9ECC1',
          300: '#F2DC97',
          400: '#E7C86A',
          500: '#D4AF37',
          600: '#B89225',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Poppins', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(-2deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        flameFlicker: {
          '0%, 100%': { transform: 'scale(1) skewX(0deg)', filter: 'drop-shadow(0 0 8px rgba(255, 180, 50, 0.9))' },
          '25%': { transform: 'scale(1.08, 0.95) skewX(2deg)', filter: 'drop-shadow(0 0 14px rgba(255, 200, 60, 1))' },
          '50%': { transform: 'scale(0.96, 1.05) skewX(-2deg)', filter: 'drop-shadow(0 0 10px rgba(255, 160, 40, 0.9))' },
          '75%': { transform: 'scale(1.04, 0.98) skewX(1deg)', filter: 'drop-shadow(0 0 16px rgba(255, 220, 80, 1))' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        twinkle: 'twinkle 2.5s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        bounceGentle: 'bounceGentle 3s ease-in-out infinite',
        flameFlicker: 'flameFlicker 0.8s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
