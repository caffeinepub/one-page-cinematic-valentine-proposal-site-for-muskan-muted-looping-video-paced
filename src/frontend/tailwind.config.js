import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                chart: {
                    1: 'oklch(var(--chart-1))',
                    2: 'oklch(var(--chart-2))',
                    3: 'oklch(var(--chart-3))',
                    4: 'oklch(var(--chart-4))',
                    5: 'oklch(var(--chart-5))'
                }
            },
            fontFamily: {
                serif: ['Cormorant Garamond', 'Georgia', 'serif'],
                display: ['Playfair Display', 'Georgia', 'serif'],
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 4px)',
                sm: 'calc(var(--radius) - 8px)',
                xl: 'calc(var(--radius) + 4px)',
                '2xl': 'calc(var(--radius) + 8px)',
                '3xl': 'calc(var(--radius) + 12px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                'premium': '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
                'premium-lg': '0 16px 48px rgba(0,0,0,0.16), 0 4px 16px rgba(0,0,0,0.12)',
                'glow': '0 0 24px rgba(255,182,193,0.3)',
                'glow-warm': '0 0 32px rgba(255,191,0,0.25)'
            },
            keyframes: {
                'accordion-down': {
                    from: {
                        height: '0'
                    },
                    to: {
                        height: 'var(--radix-accordion-content-height)'
                    }
                },
                'accordion-up': {
                    from: {
                        height: 'var(--radix-accordion-content-height)'
                    },
                    to: {
                        height: '0'
                    }
                },
                cinematicEnter: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateX(40px) scale(0.96)',
                        filter: 'blur(8px)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateX(0) scale(1)',
                        filter: 'blur(0)'
                    }
                },
                cinematicEnterReverse: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateX(-40px) scale(0.96)',
                        filter: 'blur(8px)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateX(0) scale(1)',
                        filter: 'blur(0)'
                    }
                },
                simpleFade: {
                    '0%': {
                        opacity: '0'
                    },
                    '100%': {
                        opacity: '1'
                    }
                },
                gentleGlow: {
                    '0%, 100%': {
                        boxShadow: '0 0 20px rgba(255,182,193,0.3), 0 0 40px rgba(255,182,193,0.15)'
                    },
                    '50%': {
                        boxShadow: '0 0 28px rgba(255,182,193,0.4), 0 0 56px rgba(255,182,193,0.2)'
                    }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                cinematicEnter: 'cinematicEnter 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                cinematicEnterReverse: 'cinematicEnterReverse 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                simpleFade: 'simpleFade 0.3s ease-in-out forwards',
                gentleGlow: 'gentleGlow 3s ease-in-out infinite'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
