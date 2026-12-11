/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        indigo: {
          brand: '#6366F1',
        },
        navy: {
          brand: '#0F1056',
          deep: '#07082E',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        instrument: ['"Instrument Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'indigo-glow': '0 0 40px -8px rgba(99, 102, 241, 0.45)',
        'glass-card': '0 8px 32px -4px rgba(15, 16, 86, 0.08)',
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'border-beam': 'border-beam 6s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
