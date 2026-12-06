/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0c",
        coal: "#141416",
        bone: "#f2eee3",
        lime: "#d8ff3e",
        coral: "#ff5a3c",
        cobalt: "#5b6cff",
        muted: "#9b968d",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "Impact", "Haettenschweiler", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "Times New Roman", "serif"],
        sans: ['"Space Grotesk"', "Segoe UI", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        mega: "0.32em",
      },
    },
  },
  plugins: [],
};
