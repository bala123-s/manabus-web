/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
         colors: {
      primary: "#F97316",
      primaryDark: "#EA580C",
      bgDark: "#0F172A",
      surface: "#1E293B",
      surface2: "#273447",
      textMuted: "#94A3B8",
      white: "#F8FAFC",
      borderSoft: "rgba(255,255,255,0.06)"
    }
    },
  },
  plugins: [],
};