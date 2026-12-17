import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/check": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
      "/check_output": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});
