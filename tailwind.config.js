/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1d1d1f",
        "ink-2": "#6e6e73",
        "ink-3": "#8e8e93",
        surface: "#f5f5f7",
        line: "rgba(0,0,0,0.08)",
        "line-strong": "rgba(0,0,0,0.18)",
        accent: "#FE7131",
        "accent-hover": "#FE7131",
      },
      borderRadius: { button: "10px", card: "16px", panel: "24px" },
      maxWidth: { site: "82.5rem" },
      fontSize: {
        h2: ["clamp(2rem,3.8vw,3rem)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        h3: ["clamp(1.375rem,1.8vw,1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        lead: ["clamp(1.125rem,1.4vw,1.375rem)", { lineHeight: "1.55" }],
      },
      transitionTimingFunction: { "out-soft": "cubic-bezier(.22,1,.36,1)" },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
