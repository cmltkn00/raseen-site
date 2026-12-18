import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Built into docs/ for GitHub Pages (Settings → Pages → main, /docs); relative paths so it works under /raseen-site/.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "docs", emptyOutDir: true },
});
