import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F9F7F4',
        stone: '#E8E4DF',
        mist: '#D4CFC9',
        slate: '#8C8580',
        charcoal: '#2C2825',
        ink: '#1A1714',
        copper: '#A67B5B',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'Georgia', 'serif'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h1': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h2': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
        'h3': ['1.5rem', { lineHeight: '1.35', letterSpacing: '0' }],
        'label': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.15em' }],
        'body': ['0.9375rem', { lineHeight: '1.8', letterSpacing: '0' }],
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.04em' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '160': '40rem',
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'smooth-out': 'cubic-bezier(0.0, 0.0, 0.2, 1)',
        'in-expo': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '700': '700ms',
        '900': '900ms',
      },
      aspectRatio: {
        '4/3': '4 / 3',
        '3/4': '3 / 4',
        '3/2': '3 / 2',
        '2/3': '2 / 3',
        '16/9': '16 / 9',
        '21/9': '21 / 9',
      },
      maxWidth: {
        'site': '1440px',
      },
    },
  },
  plugins: [],
}

export default config
