import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { sites } from "./build/sites-vite-plugin";

const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";

export default defineConfig({
  plugins: [react(), sites()],
  server: {
    port: 3000,
    host: true,
    watch: isCodexSeatbeltSandbox ? { useFsEvents: false, usePolling: true } : undefined,
  },
  preview: { port: 3000, host: true },
  build: { outDir: "dist", sourcemap: true },
});
