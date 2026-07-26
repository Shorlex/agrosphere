/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#2D6A4F",
        "forest-dark": "#1F4D39",
        leaf: "#74C69D",
        "leaf-soft": "#B7E4C7",
        sunset: "#F4A261",
        "sunset-soft": "#F8C291",
        navy: "#1B1B2F",
        cream: "#FAFAF7",
        ink: "#1A1A2E",
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(27, 27, 47, 0.18)",
        lift: "0 24px 60px -18px rgba(45, 106, 79, 0.35)",
        glow: "0 0 0 1px rgba(116,198,157,0.4), 0 20px 50px -12px rgba(116,198,157,0.45)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(27,27,47,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(27,27,47,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "scroll-x-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(6deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(22px) rotate(-8deg)" },
        },
        blob: {
          "0%, 100%": { borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%" },
          "50%": { borderRadius: "63% 37% 38% 62% / 56% 63% 37% 44%" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%, 100%": { transform: "scale(1.8)", opacity: "0" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "scroll-x": "scroll-x 40s linear infinite",
        "scroll-x-fast": "scroll-x 28s linear infinite",
        "scroll-x-rev": "scroll-x-rev 50s linear infinite",
        "bounce-soft": "bounce-soft 2s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 10s ease-in-out infinite",
        blob: "blob 12s ease-in-out infinite",
        "spin-slow": "spin-slow 28s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};
