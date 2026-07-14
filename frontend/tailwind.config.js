/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#05070d",
          900: "#0a0d14",
          850: "#0d1119",
          800: "#12161f",
          700: "#1a1f2b",
          600: "#252b3a",
        },
        ink: {
          50: "#f7f8fa",
          200: "#c9cdd6",
          400: "#8b93a7",
          500: "#6b7284",
        },
        circl: {
          coral: "#e8615f",
          orange: "#f0994d",
          pink: "#f2a5a0",
          purple: "#8b7cf6",
          blue: "#5b8def",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "sans-serif"],
      },
      backgroundImage: {
        "circl-gradient": "linear-gradient(90deg, #f0994d 0%, #e8615f 100%)",
        "circl-gradient-vertical": "linear-gradient(180deg, #f0994d 0%, #e8615f 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(232, 97, 95, 0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.5)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
