import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base so the build works on GitHub Pages and the FTP mirror alike.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
