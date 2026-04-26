/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gh: {
          bg: '#0d1117',
          surface: '#161b22',
          border: '#30363d',
          muted: '#21262d',
          text: '#e6edf3',
          subtle: '#8b949e',
          blue: '#2f81f7',
          'blue-hover': '#388bfd',
          green: '#3fb950',
          'green-dark': '#238636',
          red: '#f85149',
          yellow: '#d29922',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
