import type { Config } from 'tailwindcss'

// Colours follow Brand Design System v2 (violet-led). See app/globals.css for the CSS variables.
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0b0818',
        night: '#15102e',
        raised: '#1d1740',
        violet: {
          DEFAULT: '#6a2cff',
          deep: '#3a0e8c',
          bright: '#8f45ff',
          tint: '#efe8ff',
        },
        lime: '#c8ff3d',
        text: {
          DEFAULT: '#ffffff',
          2: '#c3bedb',
          3: '#9a94b8',
        },
        link: '#b79bff',
        card: {
          ink: '#0b0818',
          muted: '#5e5a78',
          line: '#eceaf3',
          tint: '#f4f2fa',
        },
        hairline: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        sans: ['Inter Tight', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic', 'Meiryo', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter Tight', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', 'Yu Gothic', 'Meiryo', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}

export default config
