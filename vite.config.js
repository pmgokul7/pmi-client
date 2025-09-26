import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allow external access
    port: 5173, // your dev port
    strictPort: true,
    // Allow ngrok host
    allowedHosts: ["kind-abnormally-redfish.ngrok-free.app"],
  },
})
