const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b', // Deep obsidian
        surface: '#18181b', // Dark zinc for panels
        text: '#fafafa', // Crisp white text
        muted: '#a1a1aa', // Muted zinc
        border: '#27272a', // Subtle borders
        primary: {
          DEFAULT: '#ffffff', // High contrast primary
          dim: '#d4d4d8',
        },
        accent: {
          DEFAULT: '#fbbf24', // Subtle metallic amber/gold
          dim: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(255,255,255,0.1)',
        'accent-glow': '0 0 40px -10px rgba(251,191,36,0.15)',
      }
    },
  },
  plugins: [],
}
