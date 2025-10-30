/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hackerGreen: "#3EFFA3",
        hackerPurple: "#A37FFF",
        bgDark: "#0D0D0D",
      },
    },
  },
  plugins: [],
};
