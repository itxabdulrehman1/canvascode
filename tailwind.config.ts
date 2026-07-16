import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core surfaces
        'background':                '#141313',
        'surface':                   '#141313',
        'surface-dim':               '#141313',
        'surface-bright':            '#3a3939',
        'surface-variant':           '#353434',
        'surface-tint':              '#c6c6c7',
        'surface-container-lowest':  '#0e0e0e',
        'surface-container-low':     '#1c1b1b',
        'surface-container':         '#201f1f',
        'surface-container-high':    '#2a2a2a',
        'surface-container-highest': '#353434',
        // Primary
        'primary':                   '#ffffff',
        'on-primary':                '#2f3131',
        'primary-fixed':             '#e2e2e2',
        'primary-fixed-dim':         '#c6c6c7',
        'primary-container':         '#e2e2e2',
        'on-primary-fixed':          '#1a1c1c',
        'on-primary-fixed-variant':  '#454747',
        'on-primary-container':      '#636565',
        'inverse-primary':           '#5d5f5f',
        // Secondary (amber/gold accent)
        'secondary':                 '#ffb95f',
        'on-secondary':              '#472a00',
        'secondary-fixed':           '#ffddb8',
        'secondary-fixed-dim':       '#ffb95f',
        'secondary-container':       '#ee9800',
        'on-secondary-fixed':        '#2a1700',
        'on-secondary-fixed-variant':'#653e00',
        'on-secondary-container':    '#5b3800',
        // Tertiary
        'tertiary':                  '#ffffff',
        'on-tertiary':               '#32302d',
        'tertiary-fixed':            '#e7e1dd',
        'tertiary-fixed-dim':        '#cbc6c1',
        'tertiary-container':        '#e7e1dd',
        'on-tertiary-fixed':         '#1d1b19',
        'on-tertiary-fixed-variant': '#494643',
        'on-tertiary-container':     '#676460',
        // On-surface
        'on-surface':                '#e5e2e1',
        'on-surface-variant':        '#c4c7c8',
        'on-background':             '#e5e2e1',
        'inverse-surface':           '#e5e2e1',
        'inverse-on-surface':        '#313030',
        // Outline
        'outline':                   '#8e9192',
        'outline-variant':           '#444748',
        // Error
        'error':                     '#ffb4ab',
        'on-error':                  '#690005',
        'error-container':           '#93000a',
        'on-error-container':        '#ffdad6',
      },
      borderRadius: {
        'DEFAULT': '0.125rem',
        'lg':      '0.25rem',
        'xl':      '0.5rem',
        'full':    '0.75rem',
      },
      spacing: {
        'xs':             '4px',
        'unit':           '4px',
        'sm':             '8px',
        'md':             '16px',
        'lg':             '24px',
        'xl':             '48px',
        'editor-padding': '20px',
        'panel-gutter':   '1px',
      },
      fontFamily: {
        'display':    ['Geist', 'sans-serif'],
        'headline':   ['Geist', 'sans-serif'],
        'body-lg':    ['Geist', 'sans-serif'],
        'body-sm':    ['Geist', 'sans-serif'],
        'label-caps': ['Geist', 'sans-serif'],
        'label-mono': ['JetBrains Mono', 'monospace'],
        'code':       ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display':    ['24px', { lineHeight: '32px',  letterSpacing: '-0.02em', fontWeight: '600' }],
        'headline':   ['18px', { lineHeight: '24px',  letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg':    ['14px', { lineHeight: '22px',  fontWeight: '400' }],
        'body-sm':    ['13px', { lineHeight: '20px',  fontWeight: '400' }],
        'label-caps': ['11px', { lineHeight: '16px',  letterSpacing: '0.05em', fontWeight: '600' }],
        'label-mono': ['11px', { lineHeight: '14px',  fontWeight: '500' }],
        'code':       ['13px', { lineHeight: '20px',  fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}

export default config
