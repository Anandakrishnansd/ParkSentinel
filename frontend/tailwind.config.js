/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        park: {
          navy: '#0F172A',     // Deep space dark blue for headers/accents
          slate: '#1E293B',    // Dark grey
          gray: '#F8FAFC',     // Base body bg (light grey)
          card: '#FFFFFF',     // Clean white cards
          green: '#10B981',    // Light green / Mint for secure states
          mint: '#ECFDF5',     // Soft green tint for backgrounds
          accent: '#0EA5E9',   // Tech blue accent
          danger: '#EF4444',   // Warning crimson
          warning: '#F59E0B',  // Alert amber
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scanLine 3s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'siren': 'sirenFlash 1s infinite alternate',
      },
      keyframes: {
        scanLine: {
          '0%': { transform: 'translateY(0%)' },
          '50%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        sirenFlash: {
          '0%': { backgroundColor: 'rgba(239, 68, 68, 0.15)', boxShadow: '0 0 10px rgba(239, 68, 68, 0.2)' },
          '100%': { backgroundColor: 'rgba(239, 68, 68, 0.35)', boxShadow: '0 0 25px rgba(239, 68, 68, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}
