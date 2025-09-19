/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      colors: {
        "flq-light": "var(--flq-light)",
        "flq-bone": "var(--flq-bone)",
        "flq-charcoal": "var(--flq-charcoal)",
        "flq-deep-charcoal": "var(--flq-deep-charcoal)",
        "flq-red": "var(--flq-red)",
      },
    },
  },
};
