import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF3333',
          light: '#FF6666',
          dark: '#CC0000'
        },
        accent: {
          DEFAULT: '#FFD700',
          light: '#FFE666',
          dark: '#CCAC00'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
      animation: {
        'gradient': 'gradient 6s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
