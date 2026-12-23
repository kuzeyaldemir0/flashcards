import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Forward all requests starting with /api to your backend
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
})
