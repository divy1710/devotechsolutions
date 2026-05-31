/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#C2652A",
          secondary: "#A66A43",
          background: "#FAF5EE",
          surface: "#F2ECE4",
          text: "#3A302A",
          border: "#D8D0C8",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(194, 101, 42, 0.18), 0 24px 60px rgba(102, 79, 62, 0.08)",
        soft: "0 18px 50px rgba(102, 79, 62, 0.08)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(194,101,42,0.12), transparent 35%), radial-gradient(circle at top right, rgba(166,106,67,0.12), transparent 30%), linear-gradient(180deg, rgba(250,245,238,1), rgba(242,236,228,0.8))",
        "grid-fade":
          "linear-gradient(rgba(122,92,74,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(122,92,74,0.08) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: 0.4, transform: "scale(1)" },
          "50%": { opacity: 0.8, transform: "scale(1.08)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4.5s ease-in-out infinite",
      },
      fontFamily: {
        serif: ["EB Garamond", "ui-serif", "Georgia"],
        sans: ["Manrope", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
