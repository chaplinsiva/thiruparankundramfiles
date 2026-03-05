import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: "#fdf8f0",
                    100: "#f9edda",
                    200: "#f2d7b0",
                    300: "#e9bc7d",
                    400: "#dfa048",
                    500: "#d4882e",
                    600: "#c06d22",
                    700: "#9f531f",
                    800: "#804321",
                    900: "#69381e",
                },
                accent: {
                    gold: "#C9A84C",
                    "gold-light": "#E8D48B",
                    amber: "#D4882E",
                    warm: "#B87333",
                },
                dark: {
                    950: "#050505",
                    900: "#0A0A0A",
                    800: "#111111",
                    700: "#1A1A1A",
                    600: "#222222",
                    500: "#2A2A2A",
                    400: "#333333",
                },
            },
            fontFamily: {
                display: ["Playfair Display", "Georgia", "serif"],
                body: ["Inter", "system-ui", "sans-serif"],
            },
            animation: {
                "fade-in": "fadeIn 1s ease-out forwards",
                "fade-in-up": "fadeInUp 0.8s ease-out forwards",
                "fade-in-delay": "fadeIn 1s ease-out 0.3s forwards",
                "pulse-glow": "pulseGlow 3s ease-in-out infinite",
                "shimmer": "shimmer 2.5s ease-in-out infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                fadeInUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                pulseGlow: {
                    "0%, 100%": { boxShadow: "0 0 20px rgba(201, 168, 76, 0.3)" },
                    "50%": { boxShadow: "0 0 40px rgba(201, 168, 76, 0.6)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
