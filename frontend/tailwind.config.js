/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ciisic: {
          ink: "#10202f",
          muted: "#5e6b77",
          blue: "#0b63ce",
          teal: "#008f8c",
          red: "#c92a3d",
          gold: "#d9a441",
          green: "#1f8a5b",
          paper: "#f7fafb"
        }
      },
      boxShadow: {
        soft: "0 24px 70px rgba(16, 32, 47, 0.16)"
      }
    }
  },
  plugins: []
};
