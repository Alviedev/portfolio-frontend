import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  // Bundled up front so the dev server doesn't discover them mid-load and reload with two Reacts.
  optimizeDeps: { include: ["react-icons/fa", "react-icons/si"] },
});
