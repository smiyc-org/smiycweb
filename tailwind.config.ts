import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070A10',
          900: '#0B0E14',
          800: '#11151F',
          700: '#151B28',
          600: '#1E2635',
          500: '#2A3447',
        },
        line: '#1E2635',
        accent: {
          DEFAULT: '#FF6B2C',
          dim: '#C2410C',
          glow: 'rgba(255, 107, 44, 0.15)',
        },
        term: {
          green: '#4ADE80',
          amber: '#FBBF24',
          red:   '#F87171',
          blue:  '#60A5FA',
          cyan:  '#22D3EE',
        },
        fg: {
          DEFAULT: '#E6EAF2',
          muted:   '#8B94A7',
          faint:   '#4B5468',
        },
      },
      fontFamily: {
        display: ['var(--font-grotesk)', 'sans-serif'],
        mono:    ['var(--font-jbmono)', 'monospace'],
        body:    ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
