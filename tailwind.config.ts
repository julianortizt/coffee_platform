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
        espresso: {
          950: "#140B06",
          900: "#1D110A",
          800: "#24160F",
          700: "#332015",
          600: "#45291B",
          500: "#5A3622",
        },
        bronze: {
          50: "#F8F1E4",
          100: "#EFE1C8",
          200: "#E2CBA4",
          300: "#D2B07B",
          400: "#C39B60",
          500: "#B8894D",
          600: "#A0723B",
          700: "#7E5930",
          800: "#5C4024",
          900: "#3D2A19",
        },
        ivory: {
          50: "#FBF7EE",
          100: "#F6F0E2",
          200: "#EFE6D3",
          300: "#E9DFC9",
          400: "#DED0B4",
        },
        forest: {
          900: "#1B2A1E",
          800: "#283B2C",
          700: "#35503A",
          600: "#456A4C",
        },
        ink: "#24160F",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.22em",
        mega: "0.34em",
      },
      boxShadow: {
        soft: "0 24px 60px -24px rgba(20, 11, 6, 0.35)",
        card: "0 18px 40px -28px rgba(20, 11, 6, 0.45)",
      },
      backgroundImage: {
        "grain":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
        "slow-spin": "slow-spin 60s linear infinite",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
