import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#07090D',
        foreground: '#F5F7FA',
        obsidian: {
          void: '#05070A',
          DEFAULT: '#07090D',
          surface: '#0D1117',
          elevated: '#131821',
          glass: 'rgba(13, 17, 23, 0.72)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        slate: {
          dim: '#484F58',
          muted: '#8B949E',
          soft: '#C9D1D9',
        },
        brand: {
          accent: '#38BDF8',
          gold: '#F59E0B',
          emerald: '#10B981',
          crimson: '#F43F5E',
          indigo: '#818CF8',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
        glass: '16px',
        heavy: '24px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glass-highlight': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.12)',
        'dossier': '0 24px 64px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
      },
      letterSpacing: {
        widest: '0.2em',
        mega: '0.35em',
      },
    },
  },
  plugins: [],
};

export default config;
