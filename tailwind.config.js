/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        appBackground: "#050505",
        appSurface: "#0f0f10",
        appSurfaceElevated: "#16171a",
        appBorder: "#2a2b2f",
        appText: "#f9fafb",
        appTextMuted: "#9ca3af",
        appAccent: "#b0daf1",
        appAccentSoft: "rgba(176, 218, 241, 0.14)",
      },
    },
  },
  plugins: [],
};
