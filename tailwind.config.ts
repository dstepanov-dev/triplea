import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    screens: {
      xs: '380px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Mid-tone sophisticated palette — neither pitch black nor bright white
        base: {
          950: '#0B0E1A',
          900: '#10131F',
          800: '#161A2B',
          700: '#1E2238',
          600: '#262B45',
          500: '#3A4063',
        },
        // Brand: warm metallic family centered on #655F54 — champagne → taupe → bronze
        brand: {
          blue: '#E5D6B0',     // light champagne (brightest stop)
          indigo: '#C9B894',   // champagne
          purple: '#8A8275',   // metal-light (mid)
          violet: '#7A7164',   // metal-warm
          magenta: '#655F54',  // metal base — THE accent color
          pink: '#9C8E6F',     // bronze-tan
          cyan: '#D4BC8C',     // copper-champagne (alt highlight)
        },
        ink: {
          DEFAULT: '#E6E8F2',
          muted: '#A6ADC8',
          dim: '#7A8099',
        },
        // Warm metal accent — harmonizes with the metallic-gold logo wordmark
        metal: {
          DEFAULT: '#655F54',
          light: '#8A8275',
          warm: '#7A7164',
          dark: '#4A453D',
          champagne: '#C9B894',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(8, 10, 22, 0.45)',
        'glass-lg': '0 24px 64px -12px rgba(8, 10, 22, 0.6)',
        glow: '0 0 40px rgba(201, 184, 148, 0.35)',
        'glow-pink': '0 0 40px rgba(101, 95, 84, 0.4)',
        'glow-metal': '0 8px 24px -8px rgba(101, 95, 84, 0.55)',
        'glow-champagne': '0 0 40px rgba(229, 214, 176, 0.3)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #E5D6B0 0%, #C9B894 30%, #8A8275 65%, #655F54 100%)',
        'brand-gradient-warm': 'linear-gradient(135deg, #D4BC8C 0%, #B89668 40%, #8A8275 75%, #655F54 100%)',
        'brand-radial': 'radial-gradient(circle at center, rgba(201, 184, 148, 0.25), transparent 70%)',
        'metal-radial': 'radial-gradient(circle at center, rgba(101, 95, 84, 0.4), transparent 70%)',
        'grid-fade': 'linear-gradient(180deg, rgba(11,14,26,0) 0%, rgba(11,14,26,1) 100%)',
      },
      animation: {
        'float-slow': 'float 14s ease-in-out infinite',
        'float-slower': 'float 22s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 6s ease-in-out infinite',
        'shimmer': 'shimmer 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -24px, 0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      letterSpacing: {
        'wider-2': '0.12em',
        'widest-2': '0.22em',
      },
    },
  },
  plugins: [],
};

export default config;
