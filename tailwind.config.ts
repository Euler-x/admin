import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: "#BC13FE",
          50: "#F6E2FF",
          100: "#ECC5FF",
          200: "#DA8FFF",
          300: "#C94DFF",
          400: "#BC13FE",
          500: "#9E0FD6",
          600: "#7E0CAD",
          700: "#5F0A84",
          800: "#40075B",
          900: "#220432",
        },
        dark: {
          DEFAULT: "#0a0a0a",
          50: "#1a1a1a",
          100: "#161616",
          200: "#111111",
          300: "#0d0d0d",
          400: "#0a0a0a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 5px #BC13FE, 0 0 20px rgba(188, 19, 254, 0.3)",
        "neon-lg": "0 0 10px #BC13FE, 0 0 40px rgba(188, 19, 254, 0.4), 0 0 80px rgba(188, 19, 254, 0.1)",
        "neon-sm": "0 0 3px #BC13FE, 0 0 10px rgba(188, 19, 254, 0.2)",
        glow: "0 0 15px rgba(188, 19, 254, 0.15)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(188, 19, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(188, 19, 254, 0.03) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 5px rgba(188, 19, 254, 0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(188, 19, 254, 0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fade-in 0.5s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
