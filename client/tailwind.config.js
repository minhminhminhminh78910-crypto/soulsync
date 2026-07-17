/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["Nunito", "sans-serif"],
        lora: ["Lora", "serif"],
      },
      colors: {
        soul: {
          sky: "#e8f4fd",
          sky2: "#d1eaf9",
          lavender: "#ede8f5",
          lavender2: "#ddd3ef",
          mint: "#e6f4f1",
          blush: "#fce8f0",
          purple: "#7c6bc9",
          purple2: "#9b8bd4",
          blue: "#5ba3d4",
          teal: "#4db8a0",
          pink: "#d86fa0",
          text: "#2d2d3a",
          text2: "#5a5a7a",
          text3: "#9090b0",
        },
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
        "bubble-in": "bubbleIn 0.4s ease forwards",
        "slide-in": "slideIn 0.3s ease forwards",
        "spin-slow": "spin 1.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        bubbleIn: {
          from: { opacity: "0", transform: "scale(0.8) translateY(10px)" },
          to: { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        slideIn: {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
