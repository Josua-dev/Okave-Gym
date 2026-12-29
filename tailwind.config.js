/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Fixed dark — used for cinematic chrome that stays dark in both themes
        ink: '#0A0A0A',
        // Themed surfaces (flip between dark and light)
        page: 'var(--page)',
        charcoal: {
          DEFAULT: 'var(--panel)',
          800: 'rgb(var(--card-rgb) / <alpha-value>)',
          700: 'var(--panel-2)',
          600: 'var(--mist-400)',
        },
        heading: 'var(--heading)',
        mist: {
          50: 'var(--mist-50)',
          100: 'var(--mist-50)',
          200: 'var(--mist-200)',
          300: 'var(--mist-300)',
          400: 'var(--mist-400)',
          500: 'var(--mist-500)',
        },
        // Fixed light greys — text on surfaces that stay dark in both themes
        snow: {
          200: '#E7E7E4',
          300: '#D6D6D2',
          400: '#A3A39E',
          500: '#75756F',
        },
        line: {
          DEFAULT: 'var(--line)',
          strong: 'var(--line-strong)',
        },
        well: {
          DEFAULT: 'var(--well)',
          strong: 'var(--well-strong)',
        },
        accent: {
          DEFAULT: '#D8F34E',
          soft: '#E6FA7E',
          deep: '#B8CF2E',
          dim: 'rgba(216, 243, 78, 0.12)',
        },
        success: '#3ECF8E',
        warning: '#F5B83D',
        error: '#F05252',
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        wordmark: ['"Anton"', '"Bebas Neue"', 'Impact', '"Arial Narrow"', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 9vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(2rem, 4.5vw, 3.25rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      borderRadius: {
        card: '14px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0,0,0,0.12)',
        lift: '0 20px 60px rgba(0,0,0,0.25)',
        accentGlow: '0 0 40px rgba(216,243,78,0.25)',
      },
      container: {
        center: true,
        padding: { DEFAULT: '1.25rem', md: '2.5rem', lg: '4rem' },
      },
      maxWidth: {
        '8xl': '88rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        snap: 'cubic-bezier(0.6, 0, 0.2, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        kenburns: 'kenburns 18s ease-out forwards',
        pulseSoft: 'pulseSoft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
