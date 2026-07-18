/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070a12",
        "ink-soft": "#0d1322",
        panel: "#101726",
        cyan: "#39d6d6",
        blue: "#6b8cff",
        lime: "#b7f56a",
        muted: "#aab7cf",
      },
      boxShadow: {
        glass: "0 22px 70px rgba(0, 0, 0, 0.38)",
        "glass-hover": "0 28px 80px rgba(0, 0, 0, 0.46)",
        cyan: "0 18px 34px rgba(57, 214, 214, 0.18)",
        cta: "0 14px 34px rgba(57, 214, 214, 0.22)",
        "cta-hover": "0 18px 44px rgba(183, 245, 106, 0.24)",
        nav: "0 18px 44px rgba(0, 0, 0, 0.28)",
      },
      fontFamily: {
        sans: ["Open Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Raleway", "Open Sans", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease both",
        "rise-in": "riseIn 0.9s ease both",
      },
    },
  },
  plugins: [],
};
