import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#FFF4EE',
          100: '#FFE4D0',
          200: '#FFC9A8',
          300: '#FFA575',
          400: '#FF7640',
          500: '#F4622A',
          600: '#E04A18',
          700: '#BB3A14',
          800: '#963018',
          900: '#7A2A18',
        },
        navy: {
          50:  '#EFF4FF',
          100: '#DBE8FF',
          600: '#2B5FA8',
          700: '#1E4D8C',
          800: '#163B6E',
          900: '#0E2A52',
        },
        warm: {
          50:  '#FFFBF7',
          100: '#FFF5EC',
          200: '#FFE8D0',
          300: '#FFD4A8',
        },
      },
      fontFamily: {
        heading: ['var(--font-poppins)', 'sans-serif'],
        body:    ['var(--font-inter)',   'sans-serif'],
      },
      boxShadow: {
        warm: '0 4px 24px 0 rgba(244, 98, 42, 0.10)',
        card: '0 2px 16px 0 rgba(14, 42, 82, 0.08)',
      },
    },
  },
  plugins: [],
}
export default config
