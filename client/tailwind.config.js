/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'magnetic': 'magnetic 0.3s ease',
        'typewriter': 'typewriter 3s steps(40) infinite',
        'bounce-glow': 'bounceGlow 2s infinite',
        'tilt-3d': 'tilt3D 0.6s ease-out',
        'parallax': 'parallax 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        typewriter: {
          '0%, 90%, 100%': { width: '0' },
          '50%, 60%': { width: '100%' },
        },
        bounceGlow: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 20px rgba(0,255,136,0.3)' },
          '50%': { transform: 'scale(1.05)', boxShadow: '0 0 40px rgba(0,255,136,0.6)' },
        },
        tilt3D: {
          '0%': { transform: 'perspective(1000px) rotateX(0) rotateY(0)' },
          '100%': { transform: 'perspective(1000px) rotateX(5deg) rotateY(5deg)' },
        },
        parallax: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-20px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 255, 136, 0.6)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      colors: {
        'cactus-dark': '#0a0a0a',
        'cactus-dark-secondary': '#121212',
        'cactus-green': '#00ff88',
        'cactus-green-dark': '#00cc6a',
        'cactus-green-light': '#00ffaa',
        'glass': 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
        'space': ['Space Mono', 'monospace'],
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}

