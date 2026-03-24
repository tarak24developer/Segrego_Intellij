/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#122620",
        moss: "#3d6b53",
        clay: "#b87333",
        mist: "#eef3ef",
        leaf: "#d9ecd4"
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        panel: "0 20px 60px rgba(18, 38, 32, 0.12)"
      }
    }
  },
  plugins: []
};
