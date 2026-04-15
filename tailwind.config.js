/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        government: {
          primary: "#001b44",
          secondary: "#003366",
          accent: "#ffd700",
          light: "#f0f4f8",
          dark: "#000d21",
        },
        medical: {
          blue: "#2c5282",
          green: "#2f855a",
          red: "#c53030",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
