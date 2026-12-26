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
        // Primary Bera Study Design System Tokens (RGB-backed so Tailwind /opacity modifiers work everywhere)
        bera: {
          cream: "rgb(var(--bera-cream-rgb) / <alpha-value>)",
          ivory: "rgb(var(--bera-ivory-rgb) / <alpha-value>)",
          sand: "rgb(var(--bera-sand-rgb) / <alpha-value>)",
          pine: "rgb(var(--bera-pine-rgb) / <alpha-value>)",
          pineDark: "rgb(var(--bera-pine-dark-rgb) / <alpha-value>)",
          terracotta: "rgb(var(--bera-terracotta-rgb) / <alpha-value>)",
          terracottaDark: "rgb(var(--bera-terracotta-dark-rgb) / <alpha-value>)",
          sage: "rgb(var(--bera-sage-rgb) / <alpha-value>)",
          sageSoft: "rgb(var(--bera-sage-soft-rgb) / <alpha-value>)",
          claySoft: "rgb(var(--bera-clay-soft-rgb) / <alpha-value>)",
        },
        // Semantic aliases so all existing components adopt Bera Study palette automatically
        brand: {
          pink: "rgb(var(--bera-terracotta-rgb) / <alpha-value>)",
          green: "rgb(var(--bera-pine-rgb) / <alpha-value>)",
          purple: "rgb(var(--bera-sage-rgb) / <alpha-value>)",
          dark: "rgb(var(--bera-pine-dark-rgb) / <alpha-value>)",
          light: "rgb(var(--bera-cream-rgb) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, var(--bera-pine) 0%, var(--bera-terracotta) 100%)',
        'gradient-pink-purple': 'linear-gradient(135deg, var(--bera-terracotta) 0%, var(--bera-pine) 100%)',
        'gradient-green-purple': 'linear-gradient(135deg, var(--bera-pine) 0%, var(--bera-sage) 100%)',
      },
      boxShadow: {
        'soft': '0 2px 10px -2px rgba(9, 24, 54, 0.06), 0 1px 3px -1px rgba(9, 24, 54, 0.04)',
        'card': '0 8px 24px -6px rgba(9, 24, 54, 0.09), 0 2px 6px -2px rgba(9, 24, 54, 0.04)',
        'card-hover': '0 18px 36px -8px rgba(9, 24, 54, 0.14), 0 4px 12px -4px rgba(9, 24, 54, 0.06)',
        'card-dark': '0 16px 36px -6px rgba(5, 14, 34, 0.45)',
        'card-dark-hover': '0 24px 48px -6px rgba(5, 14, 34, 0.6)',
        'glow-pink': '0 8px 20px -4px rgba(202, 82, 47, 0.3)',
        'glow-green': '0 8px 20px -4px rgba(16, 42, 92, 0.25)',
      }
    },
  },
  plugins: [],
};
export default config;
