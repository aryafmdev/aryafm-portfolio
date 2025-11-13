// tailwind.config.ts
import { type Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // ✅ 1. Spacing Scale (1 unit = 1px)
      spacing: {
        '1': '1px', '2': '2px', '4': '4px', '8': '8px', '12': '12px',
        '16': '16px', '20': '20px', '24': '24px', '32': '32px',
        '40': '40px', '48': '48px', '64': '64px', '80': '80px',
        '96': '96px', '128': '128px', '160': '160px', '192': '192px',
        '256': '256px', '320': '320px', '512': '512px'
      },

      // ✅ 2. Font Family
      fontFamily: {
        sans: ['Mulish', 'sans-serif'],
      },

      // ✅ 3. Font Size & Line Height (typography Mulish)
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],       // 12px / 16px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],   // 14px / 20px
        'md': ['1rem', { lineHeight: '1.5rem' }],        // 16px / 24px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],   // 18px / 28px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],    // 20px / 28px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],       // 24px / 32px
        '3xl': ['1.75rem', { lineHeight: '2.25rem' }],   // 28px / 36px
        '4xl': ['2rem', { lineHeight: '2.5rem' }],       // 32px / 40px
        '5xl': ['2.25rem', { lineHeight: '2.75rem' }],   // 36px / 44px
        '6xl': ['2.5rem', { lineHeight: '3rem' }],       // 40px / 48px
        '7xl': ['3rem', { lineHeight: '3.75rem' }],      // 48px / 60px
        '8xl': ['3.75rem', { lineHeight: '4.5rem' }],    // 60px / 72px
      },

      // ✅ 4. Color Palette
      colors: {
        neutral: {
          25: '#FDFDFD', 50: '#FAFAFA', 100: '#F5F5F5',
          200: '#E9EAEB', 300: '#D5D7DA', 400: '#A4A7AE',
          500: '#717680', 600: '#535862', 700: '#414651',
          800: '#252B37', 900: '#181D27', 950: '#0A0D12',
        },
        primary: {
          100: '#C2DBFF', 200: '#2D8CFF', 300: '#1550AC',
        },
        secondary: {
          100: '#F3B64C',
        },
        base: {
          white: '#FFFFFF',
          black: '#000000',
        },
      },
    },
  },
  plugins: [],
}

export default config
