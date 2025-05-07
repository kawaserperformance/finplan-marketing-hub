
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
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
        // ألوان العلامة التجارية بشكل مباشر
        brand: {
          green: "#29e45c",
          navy: "#03062f",
          white: "#fdfdfd",
          purple: "#3e3f5f",
          gray: "#c1c1cb",
          yellow: "#ffde59",
          red: "#c60c0c"
        }
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-in": {
          "0%": {
            opacity: 0,
            transform: "translateY(10px)"
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0)"
          }
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" }
        },
        "slide-up": {
          "0%": { 
            opacity: 0,
            transform: "translateY(20px)" 
          },
          "100%": { 
            opacity: 1,
            transform: "translateY(0)" 
          }
        },
        "pulse-brand": {
          "0%": { boxShadow: "0 0 0 0 rgba(41, 228, 92, 0.4)" },
          "70%": { boxShadow: "0 0 0 10px rgba(41, 228, 92, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(41, 228, 92, 0)" }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-up": "slide-up 0.5s ease-out",
        "pulse-brand": "pulse-brand 2s infinite"
      },
      boxShadow: {
        'brand': '0 0 15px rgba(41, 228, 92, 0.3)',
        'brand-sm': '0 0 10px rgba(41, 228, 92, 0.2)',
        'brand-lg': '0 0 20px rgba(41, 228, 92, 0.4)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
