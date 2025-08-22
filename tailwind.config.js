/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "hsl(230, 15%, 10%)",
        text: "hsl(0, 0%, 90%)",
        muted: "hsl(0, 0%, 70%)",
        accent: "hsl(200, 90%, 55%)",
        primary: "hsl(240, 80%, 60%)",
        surface: "hsl(230, 15%, 15%)",
      },
      borderRadius: {
        lg: "20px",
        md: "12px",
        sm: "6px",
      },
      boxShadow: {
        card: "0 8px 24px rgba(0,0,0,0.3)",
        modal: "0 16px 48px rgba(0,0,0,0.4)",
      },
      spacing: {
        lg: "24px",
        md: "16px",
        sm: "8px",
      },
      animation: {
        "spin-wheel": "spin 3s cubic-bezier(0.4, 0, 0.2, 1)",
        "progress-fill": "progress 2s cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
}