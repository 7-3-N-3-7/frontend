import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: path.resolve(import.meta.dirname, "../.."),
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "../../src"),
    },
  },
  server: {
    port: 5174,
    proxy: {
      // Route /api calls through the Next.js BFF (port 3000) rather than directly to Spring Boot
      // so /api/backend/* path rewriting is preserved.
      "/api": {
        target: process.env.VITE_API_PROXY_TARGET || "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
