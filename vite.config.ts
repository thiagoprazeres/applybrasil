import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    // Preserve the browser targets used by Vite 7.
    target: ["chrome107", "edge107", "firefox104", "safari16"],
  },
});
