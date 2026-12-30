import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";

const localServer = { port: 3000, strictPort: true };

export default defineConfig({
  plugins: [react(), tailwind()],
  server: localServer,
  preview: localServer,
});
