/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#fafaf9",
        night: "#0a0505",
      },
      keyframes: {
        wordPop: {
          "0%": { opacity: "0", transform: "translateY(0.6rem) scale(0.85)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        gradientPan: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" },
        },
        beamSweepA: {
          "0%": { transform: "rotate(0deg) translateX(-3%)", opacity: "0.3", filter: "brightness(1) saturate(1)" },
          "25%": { transform: "rotate(6deg) translateX(2%)", opacity: "0.8", filter: "brightness(1.5) saturate(1.6)" },
          "50%": { transform: "rotate(-4deg) translateX(-1%)", opacity: "0.25", filter: "brightness(0.65) saturate(0.8)" },
          "75%": { transform: "rotate(8deg) translateX(3%)", opacity: "0.7", filter: "brightness(1.3) saturate(1.5)" },
          "100%": { transform: "rotate(0deg) translateX(-3%)", opacity: "0.3", filter: "brightness(1) saturate(1)" },
        },
        beamSweepB: {
          "0%": { transform: "rotate(0deg) translateX(3%)", opacity: "0.28", filter: "brightness(0.85) saturate(1)" },
          "30%": { transform: "rotate(-9deg) translateX(-2%)", opacity: "0.7", filter: "brightness(1.4) saturate(1.55)" },
          "60%": { transform: "rotate(5deg) translateX(4%)", opacity: "0.85", filter: "brightness(1.55) saturate(1.7)" },
          "85%": { transform: "rotate(-6deg) translateX(-3%)", opacity: "0.3", filter: "brightness(0.7) saturate(0.85)" },
          "100%": { transform: "rotate(0deg) translateX(3%)", opacity: "0.28", filter: "brightness(0.85) saturate(1)" },
        },
        washPulse: {
          "0%, 100%": { opacity: "0.6", filter: "brightness(1) saturate(1)" },
          "30%": { opacity: "0.9", filter: "brightness(1.3) saturate(1.35)" },
          "55%": { opacity: "0.45", filter: "brightness(0.8) saturate(0.85)" },
          "80%": { opacity: "1", filter: "brightness(1.2) saturate(1.25)" },
        },
      },
      animation: {
        wordPop: "wordPop 0.55s cubic-bezier(0.22,1,0.36,1) forwards",
        gradientPan: "gradientPan 4s ease infinite",
        glowPulse: "glowPulse 3.5s ease-in-out infinite",
        beamSweepA: "beamSweepA 9s ease-in-out infinite",
        beamSweepB: "beamSweepB 11s ease-in-out infinite",
        washPulse: "washPulse 7s ease-in-out infinite",
      },
      backgroundSize: {
        "300%": "300% 300%",
      },
    },
  },
  plugins: [],
};
