/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"]
      },
      colors: {
        paper: "#F7F4EF",
        ink: "#17211D",
        moss: "#6F8876",
        sage: "#B7C8B3",
        clay: "#C8987E",
        blush: "#F1D8CC",
        graphite: "#25302B"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(38, 48, 43, 0.12)",
        glow: "0 0 46px rgba(183, 200, 179, 0.55)"
      }
    }
  },
  plugins: []
};
