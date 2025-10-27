/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                // Push Chain brand colors
                'push-purple': '#8B5CF6',
                'push-purple-light': '#A78BFA',
                'push-purple-dark': '#6B21A8',
                'push-pink': '#EC4899',
                'push-pink-light': '#F472B6',
                'push-pink-dark': '#BE185D',
                'push-magenta': '#D946EF',
                'push-magenta-light': '#E879F9',
                'push-magenta-dark': '#A21CAF',
                'push-lavender': '#E9D5FF',
                'push-lavender-dark': '#C4B5FD',
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            animation: {
                'paper-flip': 'paper-flip 4s ease-in-out infinite',
                'glitch': 'glitch 0.3s ease-in-out infinite',
                'brutalist-bounce': 'brutalist-bounce 2s ease-in-out infinite',
                'pulse-push': 'pulse-push 2s ease-in-out infinite',
            },
            boxShadow: {
                'brutalist': '4px 4px 0 #EC4899',
                'brutalist-lg': '6px 6px 0 #EC4899',
                'paper': '0 4px 8px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
            },
        },
    },
    plugins: [],
}
