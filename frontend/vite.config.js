import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    // Stop with an error if 5173 is busy. FastAPI only allows this port (CORS).
    strictPort: true,
  },
});
