/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      colors: {
        ink: '#090d16',
        panel: '#111827',
        cyan: '#38bdf8',
        indigo: '#6366f1',
        emerald: '#10b981'
      }
    }
  },
  plugins: []
};

