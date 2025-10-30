import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";

export default defineConfig({
  base: '/Aiagent/', // 👈 هذا السطر مهم جدًا لموقعك في GitHub Pages
  server: {
    host: "::",
    port: 8080,
    https: {
      key: fs.readFileSync("C:\\WINDOWS\\system32\\localhost+1-key.pem"),
      cert: fs.readFileSync("C:\\WINDOWS\\system32\\localhost+1.pem"),
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
