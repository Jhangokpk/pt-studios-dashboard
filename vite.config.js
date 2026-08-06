import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: replace 'pt-studios-dashboard' below with your actual GitHub repo name.
// This must match exactly (case-sensitive) or assets won't load on GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: "/pt-studios-dashboard/",
});
