import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#252525",
        soft: "#5f5f5f",
        rule: "#e2e2e2",
        play: { DEFAULT: "#e0142f", tint: "#ffe9ec" },
      },
      fontFamily: { sans: ["Archivo Variable", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
