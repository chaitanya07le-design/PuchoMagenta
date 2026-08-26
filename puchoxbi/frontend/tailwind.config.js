/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
                display: ['"Inter"', 'sans-serif'],
                mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
            },
            colors: {
                brand: {
                    50: '#fdf3f4',
                    100: '#fbe8ea',
                    200: '#f5d0d6',
                    300: '#edabb5',
                    400: '#e07a8e',
                    500: '#c74b63',
                    600: '#b83a53',
                    700: '#9a2d44',
                    800: '#81293c',
                    900: '#6d2536',
                },
                surface: {
                    DEFAULT: '#ffffff',
                    secondary: '#f8f9fb',
                    tertiary: '#f1f3f6',
                    border: '#eaecf0',
                },
                text: {
                    primary: '#1a1d23',
                    secondary: '#5b5f68',
                    tertiary: '#8b8f97',
                    muted: '#aeb2b9',
                },
                intent: {
                    success: { bg: '#ecfdf5', text: '#0d7d4a', border: '#a7f3d0' },
                    warning: { bg: '#fffbeb', text: '#b54708', border: '#fde68a' },
                    danger:  { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
                    info:    { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
                    neutral: { bg: '#f9fafb', text: '#4b5563', border: '#d1d5db' },
                },
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '112': '28rem',
                '128': '32rem',
            },
            borderRadius: {
                'xs': '6px',
                'sm': '8px',
                'md': '12px',
                'lg': '16px',
                'xl': '20px',
                '2xl': '24px',
            },
            boxShadow: {
                'xs': '0 1px 2px rgba(16, 24, 40, 0.04)',
                'sm': '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
                'md': '0 4px 8px rgba(16, 24, 40, 0.06), 0 2px 4px rgba(16, 24, 40, 0.04)',
                'lg': '0 12px 16px rgba(16, 24, 40, 0.04), 0 4px 8px rgba(16, 24, 40, 0.02)',
                'card': '0 2px 4px rgba(16, 24, 40, 0.03), 0 1px 2px rgba(16, 24, 40, 0.02)',
                'card-hover': '0 8px 16px rgba(16, 24, 40, 0.06), 0 2px 4px rgba(16, 24, 40, 0.02)',
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'scale-in': 'scaleIn 0.2s ease-out',
                'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.6' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
            },
            transitionTimingFunction: {
                'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
                'bounce-sm': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            },
        },
    },
    plugins: [],
}