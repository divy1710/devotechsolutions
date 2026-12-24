/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B192C",
          "navy-light": "#13294B",
          primary: "#1D4ED8",
          royal: "#2563EB",
          accent: "#38BDF8",
          background: "#F8FAFC",
          surface: "#FFFFFF",
          muted: "#F1F5F9",
          text: "#0F172A",
          "text-secondary": "#475569",
          border: "#E2E8F0",
        },
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(11, 25, 44, 0.06), 0 2px 8px -2px rgba(11, 25, 44, 0.04)",
        card: "0 10px 30px -5px rgba(11, 25, 44, 0.08), 0 4px 12px -4px rgba(11, 25, 44, 0.04)",
        elevated: "0 24px 60px -12px rgba(11, 25, 44, 0.16), 0 8px 24px -6px rgba(11, 25, 44, 0.08)",
        glow: "0 8px 24px -4px rgba(29, 78, 216, 0.28)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: 0.45 },
          "50%": { opacity: 0.85 },
        },
      },
      animation: {
        floatSlow: "floatSlow 7s ease-in-out infinite",
        pulseSubtle: "pulseSubtle 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
