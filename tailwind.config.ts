import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        warm: {
          bg:             'var(--warm-bg)',
          surface:        'var(--warm-surface)',
          border:         'var(--warm-border)',
          accent:         'var(--warm-accent)',
          'accent-light': 'var(--warm-accent-light)',
          'accent-muted': 'var(--warm-accent-muted)',
          text:           'var(--warm-text)',
          muted:          'var(--warm-muted)',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
