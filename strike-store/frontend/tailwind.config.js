/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // New Design System
        "primary": "#1754cf",
        "background-light": "#f6f6f8",
        "background-dark": "#111621",
        "surface-dark": "#1e293b",

        // Legacy Support (keeping existing names to prevent breakage)
        secondary: '#64748b', // Slate-500
        accent: '#e2e8f0', // Slate-200
        dark: '#0f172a', // Slate-900
        surface: '#1e293b', // Slate-800
        'surface-card': '#1e293b',
        'dark-brown': '#1e293b',
        'input-bg': '#334155',
        'gold-light': '#60a5fa',
        'text-light': '#f5f5f5',
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "sans": ["Inter", "sans-serif"], // Default sans
      },
      borderRadius: { "DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px" },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
