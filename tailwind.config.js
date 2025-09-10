/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{vue,ts}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))"
        },
        status: {
          assigned: "hsl(var(--status-assigned))",
          ongoing: "hsl(var(--status-ongoing))",
          review: "hsl(var(--status-review))",
          completed: "hsl(var(--status-completed))"
        },
        deadline: {
          urgent: "hsl(var(--urgent))",
          warning: "hsl(var(--warning))",
          caution: "hsl(var(--caution))",
          normal: "hsl(var(--normal))",
          completed: "hsl(var(--completed))"
        },
        complexity: {
          low: "hsl(var(--complexity-low))",
          medium: "hsl(var(--complexity-medium))",
          high: "hsl(var(--complexity-high))",
          critical: "hsl(var(--complexity-critical))"
        }
      },
      borderRadius: {
        xl: "var(--radius)"
      }
    }
  },
  plugins: []
};