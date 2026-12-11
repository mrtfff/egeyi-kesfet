import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages gibi alt dizinlerde yayınlamak için: VITE_BASE=/egeyi-kesfet/
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  optimizeDeps: { exclude: ["maplibre-gl"] },
  server: { host: true, port: 5173, fs: { allow: [".."] } },
  build: { target: "es2022" },
});
