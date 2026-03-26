import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ---  Surface scale ---
        surface: {
          DEFAULT:  'var(--color-surface)',
          low:      'var(--color-surface-low)',
          container:'var(--color-surface-container)',
          high:     'var(--color-surface-high)',
          highest:  'var(--color-surface-highest)',
          bright:   'var(--color-surface-bright)',
          variant:  'var(--color-surface-variant)',
          dim:      'var(--color-surface-dim)',
          tint:     'var(--color-surface-tint)',
        },
        // --- Primary (Neon Cyan) ---
        primary: {
          DEFAULT:   'var(--color-primary)',
          container: 'var(--color-primary-container)',
          dim:       'var(--color-primary-dim)',
          fixed:     'var(--color-primary-fixed)',
          'fixed-dim':'var(--color-primary-fixed-dim)',
        },
        'on-primary': 'var(--color-on-primary)',
        // --- Secondary ---
        secondary: {
          DEFAULT:   'var(--color-secondary)',
          container: 'var(--color-secondary-container)',
          dim:       'var(--color-secondary-dim)',
        },
        'on-secondary': 'var(--color-on-secondary)',
        // --- Tertiary (Blue) ---
        tertiary: {
          DEFAULT:   'var(--color-tertiary)',
          container: 'var(--color-tertiary-container)',
          dim:       'var(--color-tertiary-dim)',
        },
        // --- On-surface ---
        'on-surface': {
          DEFAULT: 'var(--color-on-surface)',
          variant: 'var(--color-on-surface-variant)',
        },
        // --- Outlines ---
        outline: {
          DEFAULT: 'var(--color-outline)',
          variant: 'var(--color-outline-variant)',
        },
        // --- Errors ---
        error: {
          DEFAULT: 'var(--color-error)',
          dim:     'var(--color-error-dim)',
          container:'var(--color-error-container)',
        },
        // --- Convenience aliases ---
        background: 'var(--color-surface)',
      },

      fontFamily: {
        sans:     ['Inter', 'ui-sans-serif', 'system-ui'],
        display:  ['"Plus Jakarta Sans"', 'ui-sans-serif'],
        headline: ['"Plus Jakarta Sans"', 'ui-sans-serif'],
        body:     ['Inter', 'ui-sans-serif'],
        label:    ['Inter', 'ui-sans-serif'],
      },

      borderRadius: {
        'sm':   '0.25rem',
        'md':   '0.5rem',
        'lg':   '0.75rem',
        'xl':   '1rem',
        '2xl':  '1.5rem',
        '3xl':  '2rem',
        'pill': '9999px',
      },

      boxShadow: {
        'glow-primary': '0 0 40px rgba(0, 255, 252, 0.08)',
        'glow-ambient': '0 20px 40px rgba(0, 0, 0, 0.4)',
        'glow-hover':   '0 0 30px rgba(194, 255, 253, 0.15)',
        'glow-ai':      '0 8px 32px rgba(0, 230, 227, 0.12)',
      },

      backdropBlur: {
        glass:  '20px',
        'glass-heavy': '40px',
      },

      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.2, 0, 0, 1)',
        'decel':   'cubic-bezier(0.2, 0, 0, 1)',
      },

      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.2,0,0,1) infinite',
        'slide-up':   'slide-up 0.4s cubic-bezier(0.2,0,0,1)',
        'fade-in':    'fade-in 0.3s cubic-bezier(0.2,0,0,1)',
      },

      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,255,252,0.06)' },
          '50%':       { boxShadow: '0 0 40px rgba(0,255,252,0.18)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
