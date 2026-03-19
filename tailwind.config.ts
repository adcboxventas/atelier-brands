import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        background: "#f4efe7",
        foreground: "#181411",
        ivory: "#f8f4ed",
        ink: "#181411",
        concrete: "#8e8478",
        line: "#d7cec2",
        bronze: "#a97742",
        copper: "#915b3d",
        surface: "#f8f2e8",
        surfaceStrong: "#f0e7da"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"]
      },
      boxShadow: {
        soft: "0 20px 70px rgba(24, 20, 17, 0.08)",
        float: "0 40px 90px rgba(24, 20, 17, 0.14)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at 15% 15%, rgba(169,119,66,0.18), transparent 28%), radial-gradient(circle at 80% 0%, rgba(145,91,61,0.12), transparent 26%), linear-gradient(180deg, #f7f2ea 0%, #efe6d9 100%)"
      }
    }
  },
  plugins: [],
};

export default config;
