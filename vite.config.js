import { defineConfig } from "vite";

// base relativa garante funcionamento em subpastas (ex.: GitHub Pages) e na raiz.
export default defineConfig({
  base: "./",
  publicDir: "public",
});
