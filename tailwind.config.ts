import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EEF3F8",
          100: "#E3EBF3",
          400: "#6E8DB1",
          500: "#5B7AA0", // azul del logo
          600: "#3F6491", // botones
          700: "#33547D",
        },
        ink: "#1D1D1F",
        muted: "#6E6E73",
        surface: "#F5F5F7",
        paper: "#FBFBFD",
        night: "#000000",
        wa: "#25D366",
        line: "#E5E5EA",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "\"SF Pro Display\"", "\"Inter Variable\"", "system-ui", "sans-serif"],
      },
      borderRadius: { "4xl": "2rem" },
      letterSpacing: { tightest: "-0.035em" },
    },
  },
  plugins: [],
} satisfies Config;
