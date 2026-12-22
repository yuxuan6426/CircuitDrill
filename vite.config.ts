import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  base: "/CircuitDrill/",
  plugins: [
    tailwindcss(),
    {
      name: "serve-guide-index",
      configureServer(server) {
        // In dev, Vite would otherwise fall back to the practice SPA for this directory.
        server.middlewares.use((req, _res, next) => {
          const prefix = server.config.base + "guide/";
          if (req.url?.split("?")[0] === prefix)
            req.url = prefix + "index.html" + req.url.slice(prefix.length);
          next();
        });
      },
    },
  ],
  server: {
    watch: {
      ignored: ["**/.local/**", "**/.playwright-cli/**", "**/docs/assets/**"],
    },
  },
});
