/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(230, 15%, 10%)',
        foreground: 'hsl(0, 0%, 90%)',
        muted: 'hsl(0, 0%, 70%)',
        accent: 'hsl(200, 90%, 55%)',
        primary: 'hsl(240, 80%, 60%)',
        surface: 'hsl(230, 15%, 15%)',
        'primary-foreground': 'hsl(0, 0%, 100%)',
        'surface-foreground': 'hsl(0, 0%, 90%)',
        border: 'hsl(230, 15%, 20%)',
        input: 'hsl(230, 15%, 15%)',
        ring: 'hsl(240, 80%, 60%)',
        destructive: 'hsl(0, 84%, 60%)',
        'destructive-foreground': 'hsl(0, 0%, 98%)',
      },
      borderRadius: {
        lg: '20px',
        md: '12px',
        sm: '6px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 24px rgba(0,0,0,0.3)',
        'modal': '0 16px 48px rgba(0,0,0,0.4)',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 1s ease-in-out infinite',
      },
      fontFamily: {
        'display': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}