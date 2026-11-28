import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

// Sample bank statement for the in-browser mock: ./data (organizer-provided challenge data).
const SAMPLES = process.env.SAMPLES_DIR ?? fileURLToPath(new URL("./data", import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@samples": SAMPLES } },
  server: { port: 5173, host: true, fs: { allow: [".", SAMPLES] } },
});
