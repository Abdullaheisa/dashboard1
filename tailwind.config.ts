import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fffdf0",
          100: "#fff9db",
          200: "#fff0af",
          300: "#fee27d",
          400: "#fdd343",
          500: "#f9d602",
          600: "#d8ab00",
          700: "#ab7b00",
          800: "#855b08",
          900: "#714a0f",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
