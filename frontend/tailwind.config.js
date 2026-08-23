/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#020408', // Deep Velvet Obsidian
          subtle: '#060a12',  // Midnight Void
          surface: '#0b1220', // Dark Slate Glass
          'surface-hover': '#131e33',
          card: 'rgba(11, 18, 32, 0.65)',
        },
        primary: {
          DEFAULT: '#6366f1', // Royal Electric Indigo
          light: '#818cf8',
          dark: '#4f46e5',
          glow: 'rgba(99, 102, 241, 0.25)',
        },
        accent: {
          DEFAULT: '#818cf8', // Indigo
          gold: '#f59e0b',    // Champagne Gold / Amber
          champagne: '#fbbf24',
          cyan: '#38bdf8',    // Electric Sky
          violet: '#8b5cf6',  // Royal Amethyst
          purple: '#a855f7',  // Orchid
          emerald: '#10b981', // Luminous Mint
          rose: '#f43f5e',    // Velvet Rose
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-grid': 'linear-gradient(to right, rgba(99, 102, 241, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.04) 1px, transparent 1px)',
        'mesh-gradient': 'radial-gradient(ellipse 80% 80% at 20% 20%, rgba(99,102,241,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 80% 80%, rgba(168,85,247,0.10) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 50% 10%, rgba(245,158,11,0.05) 0%, transparent 60%)',
      },
      animation: {
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6.5s ease-in-out infinite',
        'float-delayed': 'float 7.5s ease-in-out 2s infinite',
        'float-fast': 'float 5s ease-in-out 1s infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'border-pulse': 'border-pulse 3s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 5s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'slide-down': 'slide-down 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'spin-slow': 'spin 16s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'border-pulse': {
          '0%, 100%': { borderColor: 'rgba(99,102,241,0.2)' },
          '50%': { borderColor: 'rgba(168,85,247,0.5)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99,102,241,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(168,85,247,0.35), 0 0 60px rgba(99,102,241,0.15)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glow-indigo': '0 0 30px rgba(99,102,241,0.3), 0 0 60px rgba(99,102,241,0.12)',
        'glow-violet': '0 0 30px rgba(139,92,246,0.3), 0 0 60px rgba(139,92,246,0.12)',
        'glow-gold': '0 0 25px rgba(245,158,11,0.3), 0 0 50px rgba(245,158,11,0.1)',
        'glow-emerald': '0 0 25px rgba(16,185,129,0.3)',
        'glow-cyan': '0 0 25px rgba(56,189,248,0.3)',
        'card-premium': '0 10px 40px -10px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.08) inset',
        'nav-pill': '0 16px 45px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.1) inset',
      }
    },
  },
  plugins: [],
}