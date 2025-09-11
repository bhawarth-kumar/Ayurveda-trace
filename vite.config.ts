// vite.config.ts
import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createServer } from "./server"; // Make sure this file exists

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    fs: {
      allow: [
        path.resolve(__dirname),   // Project root
        path.resolve(__dirname, "client"),
        path.resolve(__dirname, "shared")
      ],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },
  build: {
    outDir: "dist/spa",
  },
  plugins: [
    react(),       // React plugin
    expressPlugin() // Custom Express plugin
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));

// ---------- Custom Express plugin ----------
function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve", // Only during development
    configureServer(server) {
      const app = createServer(); // Your Express app

      // Add Express app as middleware to Vite dev server
      server.middlewares.use(app);
    },
  };
}
