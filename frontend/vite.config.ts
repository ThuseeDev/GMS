import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 700
  },
  plugins: [
    react(),
    viteCompression({
      algorithm: "gzip", // or 'brotliCompress'
      ext: ".gz", // or '.br' for Brotli
      threshold: 10240, // Only compress files larger than 10KB
      deleteOriginFile: false, // Keep the original uncompressed files
    }),
  ],
  server: {
    host: "0.0.0.0", // Listen on all network interfaces
    port: 5173, // Specify the port if needed
  },
});
