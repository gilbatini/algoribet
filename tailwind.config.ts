import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A',
        surface: '#141414',
        border: '#2A2A2A',
        accent: '#C8FF00',
        'text-main': '#E8E8E8',
        'text-mid': '#888888',
        'text-dim': '#444444',
        win: '#4ADE80',
        loss: '#F87171',
        pending: '#FBBF24',
      },
      fontFamily: {
        display: ["'Bebas Neue'", 'Impact', 'sans-serif'],
        mono: ["'DM Mono'", "'Fira Mono'", 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
