/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gh: {
          bg: 'var(--background)',
          surface: 'var(--card-bg)',
          border: 'var(--border-color)',
          muted: 'var(--border-muted)',
          text: 'var(--foreground)',
          subtle: 'var(--text-muted)',
          blue: 'var(--primary)',
          'blue-hover': 'var(--primary-hover)',
          green: 'var(--success)',
          'green-dark': 'var(--success-hover)',
          red: 'var(--danger)',
          yellow: 'var(--warning)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
