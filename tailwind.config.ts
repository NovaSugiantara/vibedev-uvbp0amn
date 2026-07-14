import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        category: {
          whites: { card: '#f0f9ff', accent: '#0284c7', dot: '#0ea5e9', ring: '#bae6fd' },
          lights: { card: '#fffbeb', accent: '#b45309', dot: '#eab308', ring: '#fde68a' },
          darks: { card: '#eef2ff', accent: '#4338ca', dot: '#6366f1', ring: '#c7d2fe' },
          delicates: { card: '#fff1f2', accent: '#be123c', dot: '#f43f5e', ring: '#fecdd3' },
          'heavy-duty': { card: '#fff7ed', accent: '#9a3412', dot: '#f97316', ring: '#fed7aa' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s ease-out',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.25)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(0.5rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
