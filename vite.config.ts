import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  base: "/CircuitDrill/",
  plugins: [tailwindcss()],
  server: {
    watch: {
      ignored: ["**/.local/**", "**/.playwright-cli/**", "**/docs/assets/**"],
    },
  },
});
